import joblib
import pandas as pd
import numpy as np
from datetime import datetime, timedelta
import os
import hashlib
from services.planogram import DEFAULT_PRODUCT_PRICES

# Load ensemble model
MODELS_DIR = os.path.join(os.path.dirname(os.path.dirname(__file__)), "models")
ENSEMBLE_PATH = os.path.join(MODELS_DIR, "ensemble_model.joblib")

ensemble = None
lgbm_model = None
prophet_model = None
encoders = None
features = None

def load_forecasting_model():
    global ensemble, lgbm_model, prophet_model, encoders, features
    if os.path.exists(ENSEMBLE_PATH):
        try:
            ensemble = joblib.load(ENSEMBLE_PATH)
            lgbm_model = ensemble["lightgbm"]
            prophet_model = ensemble["prophet"]
            encoders = ensemble["encoders"]
            features = ensemble["features"]
            print("[Forecasting] Ensemble model loaded successfully ✅")
        except Exception as e:
            print(f"[Forecasting] Failed to load ensemble: {e}")
    else:
        print("[Forecasting] Ensemble model not found. Forecasting will use mock data.")

# Initial load
load_forecasting_model()

async def get_sku_forecast(product_id: str, store_id: str = "store_1", days: int = 7):
    """
    Generate demand forecast for a specific SKU over a period.
    """
    if ensemble is None:
        return _generate_mock_forecast(product_id, days)

    try:
        forecasts = []
        base_date = datetime.now()
        
        sku_id_fmt = product_id.replace('-', '_')
        sku_hash = int(hashlib.md5(sku_id_fmt.encode()).hexdigest(), 16)
        base_sales = 5.0 + (sku_hash % 20)
        base_price = DEFAULT_PRODUCT_PRICES.get(product_id, 100.0)

        # 1. Prophet macro_trend forecast for all required dates
        # Get prophet dataframe
        future_dates = [base_date + timedelta(days=i) for i in range(1, days + 1)]
        df_prophet = pd.DataFrame({'ds': [d.replace(tzinfo=None) for d in future_dates]})
        prophet_forecast = prophet_model.predict(df_prophet)
        trend_mapping = dict(zip(prophet_forecast['ds'].dt.date, prophet_forecast['trend']))

        for i, future_date in enumerate(future_dates):
            # 2. Get the trend for this day
            macro_trend = trend_mapping.get(future_date.replace(tzinfo=None).date(), 0)

            input_data = {
                'sku_id': sku_id_fmt,
                'store_id': store_id,
                'price': float(base_price),
                'weekday': future_date.strftime('%A'),
                'is_weekend': 1 if future_date.weekday() >= 5 else 0,
                'is_festival': 0,
                'promotion_flag': 1 if (sku_hash + future_date.day) % 10 == 0 else 0,
                'weather_type': 'moderate',
                'stockout_flag': 0,
                'sales_lag_7': base_sales + float((i + sku_hash) % 4),
                'sales_lag_14': base_sales * 1.1,
                'sales_lag_28': base_sales * 0.9,
                'sales_rolling_mean_7': base_sales + 1.0,
                'sales_rolling_mean_28': base_sales,
                'year': future_date.year,
                'month': future_date.month,
                'day': future_date.day,
                'dayofweek': future_date.weekday(),
                'macro_trend': macro_trend
            }
            
            # Encode
            df_input = pd.DataFrame([input_data])
            for col, le in encoders.items():
                if col in df_input.columns:
                    try:
                        df_input[col] = le.transform(df_input[col].astype(str))
                    except:
                        df_input[col] = 0

            # Ensure all features exist in correct order
            missing_cols = set(features) - set(df_input.columns)
            for col in missing_cols:
                df_input[col] = 0
            
            df_input = df_input[features]

            # Predict using LightGBM
            prediction = lgbm_model.predict(df_input)[0]
            forecasts.append({
                "date": future_date.strftime("%Y-%m-%d"),
                "demand": round(float(prediction), 2)
            })
            
        return forecasts
    except Exception as e:
        print(f"[Forecasting] Error during prediction: {e}")
        return _generate_mock_forecast(product_id, days)

def _generate_mock_forecast(product_id: str, days: int):
    base_date = datetime.now()
    return [
        {
            "date": (base_date + timedelta(days=i)).strftime("%Y-%m-%d"),
            "demand": round(10 + np.random.normal(0, 2), 2)
        }
        for i in range(1, days + 1)
    ]

async def sync_forecasts_to_db(db):
    """
    Periodically run forecasts for all products and update the 'forecasts' collection.
    """
    if db is None: return
    
    products = await db.products.find().to_list(length=100)
    for p in products:
        pid = p["_id"]
        forecast_data = await get_sku_forecast(pid)
        
        # Update or insert
        await db.forecasts.update_one(
            {"productId": pid, "storeId": "store_1"},
            {"$set": {
                "productId": pid,
                "storeId": "store_1",
                "forecast": forecast_data,
                "updatedAt": datetime.now().isoformat()
            }},
            upsert=True
        )
    print(f"[Forecasting] Updated forecasts for {len(products)} products.")

async def get_replenishment_suggestions(db):
    """
    Generate replenishment suggestions for the store.
    Logic: Suggested Order = Next 7 days forecast vs current stock.
    """
    if db is None: return []
    
    suggestions = []
    products = await db.products.find().to_list(length=50)
    inventory_map = {inv["productId"]: inv for inv in await db.inventory.find().to_list(length=100)}
    
    for p in products:
        pid = p["_id"]
        inv = inventory_map.get(pid, {"currentStock": 0, "reorderLevel": 15})
        
        # Get forecast for next 7 days
        forecast_data = await get_sku_forecast(pid, days=7)
        total_forecast_demand = sum(item["demand"] for item in forecast_data)
        
        current_stock = inv["currentStock"]
        reorder_level = inv["reorderLevel"]
        
        # Simple Logic: if current stock < reorder level OR current stock < next 7 days demand
        if current_stock < reorder_level or current_stock < total_forecast_demand:
            suggested_qty = max(0, int(total_forecast_demand * 1.2 - current_stock))
            if suggested_qty > 0:
                suggestions.append({
                    "productId": pid,
                    "productName": p["name"],
                    "currentStock": current_stock,
                    "reorderLevel": reorder_level,
                    "forecastedDemand": round(total_forecast_demand, 1),
                    "suggestedQuantity": suggested_qty,
                    "priority": "High" if current_stock < (reorder_level / 2) else "Medium",
                    "estimatedCost": round(suggested_qty * p["price"], 2)
                })
    
    # Sort by priority and loss potential
    suggestions.sort(key=lambda x: (x["priority"] == "High", x["estimatedCost"]), reverse=True)
    return suggestions
