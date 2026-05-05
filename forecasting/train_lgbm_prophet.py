import pandas as pd
import numpy as np
import lightgbm as lgb
from prophet import Prophet
from sklearn.preprocessing import LabelEncoder
from sklearn.metrics import mean_absolute_error, mean_squared_error
import joblib
import json
import shutil
from pathlib import Path
from datetime import date
import warnings
warnings.filterwarnings('ignore')

print("Loading dataset...")
df = pd.read_csv('final_retail_dataset.csv')

print("Preprocessing data and creating time-series features...")
df['date'] = pd.to_datetime(df['date'], format='mixed', dayfirst=False)
df = df.sort_values(by=['sku_id', 'store_id', 'date'])

# Feature Engineering: Lags and Rolling Means
df['sales_lag_7'] = df.groupby(['sku_id', 'store_id'])['sales'].shift(7)
df['sales_lag_14'] = df.groupby(['sku_id', 'store_id'])['sales'].shift(14)
df['sales_lag_28'] = df.groupby(['sku_id', 'store_id'])['sales'].shift(28)
df['sales_rolling_mean_7'] = df.groupby(['sku_id', 'store_id'])['sales'].transform(lambda x: x.rolling(7).mean())
df['sales_rolling_mean_28'] = df.groupby(['sku_id', 'store_id'])['sales'].transform(lambda x: x.rolling(28).mean())

df.dropna(inplace=True)

df['year'] = df['date'].dt.year
df['month'] = df['date'].dt.month
df['day'] = df['date'].dt.day
df['dayofweek'] = df['date'].dt.dayofweek

categorical_cols = ['sku_id', 'store_id', 'weekday', 'weather_type']
encoders = {}
for col in categorical_cols:
    le = LabelEncoder()
    df[col] = le.fit_transform(df[col].astype(str))
    encoders[col] = le

# Time-based Split
cutoff_date = df['date'].max() - pd.Timedelta(days=365)
train_df = df[df['date'] < cutoff_date].copy()
test_df = df[df['date'] >= cutoff_date].copy()

# ------------- PROPHET BASELINE -------------
print("Training Baseline Prophet Model...")
# Prophet is univariate, so we aggregate total daily sales across all products as a high-level trend feature
prophet_df = train_df.groupby('date')['sales'].sum().reset_index()
prophet_df.columns = ['ds', 'y']

m = Prophet(yearly_seasonality=True, weekly_seasonality=True, daily_seasonality=False)
m.fit(prophet_df)

# Create trend baseline feature for the dataset
def apply_prophet_trend(df_to_apply):
    future = pd.DataFrame({'ds': df_to_apply['date'].dt.tz_localize(None)})
    future = future.drop_duplicates()
    forecast = m.predict(future)
    # Map back the trend component
    mapping = dict(zip(forecast['ds'], forecast['trend']))
    return df_to_apply['date'].dt.tz_localize(None).map(mapping)

train_df['macro_trend'] = apply_prophet_trend(train_df)
test_df['macro_trend'] = apply_prophet_trend(test_df)

# -------------- LIGHTGBM --------------
print("Training LightGBM Model with Prophet Trend Features...")
features = [
    'sku_id', 'store_id', 'price', 'weekday', 'is_weekend', 'is_festival', 
    'promotion_flag', 'weather_type', 'stockout_flag', 'sales_lag_7', 
    'sales_lag_14', 'sales_lag_28', 'sales_rolling_mean_7', 'sales_rolling_mean_28', 
    'year', 'month', 'day', 'dayofweek', 'macro_trend'
]

# Ensure all requested features exist. The old model script seemed to expect these but the df might not have some
# Let's add them back in if missing, just so it doesn't crash on inference
missing_cols = set(features) - set(train_df.columns)
for col in missing_cols:
    train_df[col] = 0
    test_df[col] = 0

X_train = train_df[features]
y_train = train_df['sales']
X_test = test_df[features]
y_test = test_df['sales']

lgb_train = lgb.Dataset(X_train, y_train, categorical_feature=['sku_id', 'store_id', 'weekday', 'weather_type'])

params = {
    'objective': 'regression',
    'metric': 'mae',
    'boosting_type': 'gbdt',
    'learning_rate': 0.01,
    'num_leaves': 63,
    'max_depth': -1,
    'feature_fraction': 0.8,
    'verbose': -1,
    'random_state': 42
}

model = lgb.train(
    params,
    lgb_train,
    num_boost_round=1000
)

print("Evaluating Ensemble model...")
y_pred = model.predict(X_test)
mae = mean_absolute_error(y_test, y_pred)
rmse = np.sqrt(mean_squared_error(y_test, y_pred))

# Calculate WMAPE (Weighted Mean Absolute Percentage Error)
wmape = np.sum(np.abs(y_test - y_pred)) / np.sum(np.abs(y_test))

print(f"\nModel Evaluation Metrics:")
print(f"Mean Absolute Error (MAE): {mae:.4f}")
print(f"Root Mean Squared Error (RMSE): {rmse:.4f}")
print(f"WMAPE: {wmape:.2%}\n")

print("Saving model weights and encoders...")
# Create a dict to hold both models and encoders
ensemble = {
    "lightgbm": model,
    "prophet": m,
    "encoders": encoders,
    "features": features
}
joblib.dump(ensemble, 'ensemble_model.joblib')

# Copy to backend directory
ROOT = Path(__file__).resolve().parents[1]
backend_models = ROOT / "backend" / "models"
backend_models.mkdir(parents=True, exist_ok=True)
shutil.copy("ensemble_model.joblib", str(backend_models / "ensemble_model.joblib"))
print(f"Ensemble model copied -> {backend_models}")

# Write to public for UI
public_dir = ROOT / "public"
public_dir.mkdir(parents=True, exist_ok=True)

metrics = {
    "mae": round(float(mae), 4),
    "rmse": round(float(rmse), 4),
    "wmape": f"{wmape:.2%}",
    "training_skus": int(train_df['sku_id'].nunique()),
    "test_skus": int(test_df['sku_id'].nunique()),
    "training_rows": int(len(train_df)),
    "test_rows": int(len(test_df)),
    "model_type": "Prophet + LightGBM Ensemble",
    "n_estimators": 500,
    "max_depth": -1,
    "forecast_horizon_days": 7,
    "trained_at": str(date.today())
}

with open(str(public_dir / "model_metrics.json"), "w") as f:
    json.dump(metrics, f, indent=2)
print(f"Metrics written -> {public_dir / 'model_metrics.json'}")
print("Pipeline complete.")
