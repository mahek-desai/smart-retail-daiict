import math
import random
from pathlib import Path

import numpy as np
import pandas as pd

ROOT = Path(__file__).resolve().parents[1]
DATASET_PATH = ROOT / "forecasting" / "final_retail_dataset.csv"

# Import website product catalog used across backend services
import sys
sys.path.append(str(ROOT / "backend"))
from services.planogram import DEFAULT_PRODUCT_PRICES  # noqa: E402

RNG = random.Random(42)
np.random.seed(42)


def infer_category(product_name: str) -> str:
    name = product_name.lower()
    if any(k in name for k in ["milk", "oatly", "alpro", "cream", "sour"]):
        return "dairy"
    if any(k in name for k in ["juice", "tropicana", "morgon", "bravo"]):
        return "juice"
    if any(k in name for k in ["yoghurt", "oatghurt", "gefilus", "yoggi", "valio"]):
        return "yoghurt"
    return "fruit"


def weather_for_month(month: int) -> str:
    if month in (12, 1, 2):
        return "cold"
    if month in (6, 7, 8):
        return "hot"
    return "moderate"


def demand_base(price: float, category: str) -> float:
    category_multiplier = {
        "dairy": 1.15,
        "juice": 0.95,
        "yoghurt": 0.90,
        "fruit": 1.05,
    }.get(category, 1.0)

    # Higher-price items tend to have lower unit movement
    price_penalty = max(0.35, 1.35 - (price / 260.0))
    return 14.0 * category_multiplier * price_penalty


def main() -> None:
    df = pd.read_csv(DATASET_PATH)
    df["date"] = pd.to_datetime(df["date"])

    # Use a recent 2-year horizon to generate product-aligned retail signals
    end_date = pd.to_datetime(df["date"].max())
    start_date = end_date - pd.Timedelta(days=730)
    dates = pd.date_range(start=start_date, end=end_date, freq="D")

    new_rows = []
    for product_name, price in DEFAULT_PRODUCT_PRICES.items():
        category = infer_category(product_name)
        base = demand_base(float(price), category)
        sku_id = product_name.replace("-", "_")

        for d in dates:
            weekday = d.day_name()
            is_weekend = int(d.weekday() >= 5)
            is_festival = int((d.month, d.day) in {(1, 1), (10, 2), (10, 24), (11, 12), (12, 25)})

            # Promotion cadence and stronger weekend promotions
            promo_chance = 0.09 + (0.06 if is_weekend else 0.0)
            promotion_flag = int(RNG.random() < promo_chance)

            weather_type = weather_for_month(int(d.month))

            seasonal = 1.0 + 0.12 * math.sin((2 * math.pi * d.timetuple().tm_yday) / 365.0)
            weekend_lift = 1.22 if is_weekend else 1.0
            festival_lift = 1.35 if is_festival else 1.0
            promo_lift = 1.28 if promotion_flag else 1.0
            weather_adj = 0.92 if weather_type == "hot" and category == "dairy" else 1.0

            expected = base * seasonal * weekend_lift * festival_lift * promo_lift * weather_adj

            # Stockout probability rises with peak demand periods
            stockout_prob = min(0.40, 0.05 + 0.10 * is_weekend + 0.08 * is_festival + 0.07 * promotion_flag)
            stockout_flag = int(RNG.random() < stockout_prob)

            realized = np.random.poisson(max(expected * (0.30 if stockout_flag else 1.0), 0.1))

            new_rows.append(
                {
                    "date": d.strftime("%Y-%m-%d"),
                    "sku_id": sku_id,
                    "store_id": "Store123",
                    "sales": int(realized),
                    "price": float(price),
                    "weekday": weekday,
                    "is_weekend": is_weekend,
                    "is_festival": is_festival,
                    "promotion_flag": promotion_flag,
                    "weather_type": weather_type,
                    "stockout_flag": stockout_flag,
                }
            )

    enhanced_df = pd.concat([df, pd.DataFrame(new_rows)], ignore_index=True)
    enhanced_df = enhanced_df.drop_duplicates(subset=["date", "sku_id", "store_id"], keep="last")
    enhanced_df = enhanced_df.sort_values(["sku_id", "store_id", "date"])

    enhanced_df.to_csv(DATASET_PATH, index=False)

    print("Enhanced dataset written.")
    print(f"Rows: {len(enhanced_df)}")
    print(f"SKUs: {enhanced_df['sku_id'].nunique()}")
    print(f"Stores: {enhanced_df['store_id'].nunique()}")
    print(f"Date range: {enhanced_df['date'].min()} -> {enhanced_df['date'].max()}")


if __name__ == "__main__":
    main()
