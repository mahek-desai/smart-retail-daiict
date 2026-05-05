import csv
import os
import re
from datetime import datetime
from typing import Any, Dict, Optional

BASE_DIR = os.path.dirname(os.path.dirname(os.path.dirname(__file__)))
YOLO_RESULTS_CSV = os.path.join(BASE_DIR, 'yolov11_training_results', 'results.csv')
RESNET_NOTEBOOK = os.path.join(BASE_DIR, 'text files', 'DA_Resnet_classification.ipynb')
FORECAST_SCRIPT = os.path.join(BASE_DIR, 'forecasting', 'train_model (1).py')


def _to_float(value: Any) -> Optional[float]:
    try:
        return float(value)
    except (TypeError, ValueError):
        return None


def _read_last_csv_row(file_path: str) -> Optional[Dict[str, str]]:
    if not os.path.exists(file_path):
        return None

    with open(file_path, mode='r', encoding='utf-8', newline='') as csv_file:
        reader = csv.DictReader(csv_file)
        last_row = None
        for row in reader:
            last_row = row
        return last_row


def _extract_best_resnet_val_accuracy(ipynb_path: str) -> Optional[float]:
    if not os.path.exists(ipynb_path):
        return None

    with open(ipynb_path, mode='r', encoding='utf-8') as notebook_file:
        raw_text = notebook_file.read()

    matches = re.findall(r'Validation accuracy improved to\s+([0-9]*\.?[0-9]+)', raw_text)
    if not matches:
        return None

    values = [_to_float(m) for m in matches]
    values = [v for v in values if v is not None]
    if not values:
        return None

    return max(values)


def _has_forecasting_eval_prints(file_path: str) -> bool:
    if not os.path.exists(file_path):
        return False

    with open(file_path, mode='r', encoding='utf-8') as source_file:
        src = source_file.read()

    return 'Mean Absolute Error (MAE)' in src and 'Root Mean Squared Error (RMSE)' in src


def get_model_evaluation_metrics() -> Dict[str, Any]:
    yolo_last = _read_last_csv_row(YOLO_RESULTS_CSV)

    yolo_metrics = {
        'source': os.path.relpath(YOLO_RESULTS_CSV, BASE_DIR).replace('\\', '/'),
        'available': bool(yolo_last),
        'epoch': _to_float(yolo_last.get('epoch')) if yolo_last else None,
        'precision_b': _to_float(yolo_last.get('metrics/precision(B)')) if yolo_last else None,
        'recall_b': _to_float(yolo_last.get('metrics/recall(B)')) if yolo_last else None,
        'map50_b': _to_float(yolo_last.get('metrics/mAP50(B)')) if yolo_last else None,
        'map50_95_b': _to_float(yolo_last.get('metrics/mAP50-95(B)')) if yolo_last else None,
    }

    resnet_best_val_acc = _extract_best_resnet_val_accuracy(RESNET_NOTEBOOK)
    resnet_metrics = {
        'source': os.path.relpath(RESNET_NOTEBOOK, BASE_DIR).replace('\\', '/'),
        'available': resnet_best_val_acc is not None,
        'best_validation_accuracy': resnet_best_val_acc,
    }

    forecast_script_has_eval = _has_forecasting_eval_prints(FORECAST_SCRIPT)
    forecasting_metrics = {
        'source': os.path.relpath(FORECAST_SCRIPT, BASE_DIR).replace('\\', '/'),
        'available': False,
        'mae': None,
        'rmse': None,
        'note': 'MAE/RMSE print statements exist in training script, but no persisted evaluation output file was found.'
        if forecast_script_has_eval
        else 'No persisted forecasting evaluation artifact found.',
    }

    return {
        'generated_at': datetime.now().isoformat(),
        'yolo_detection': yolo_metrics,
        'resnet_classification': resnet_metrics,
        'forecasting': forecasting_metrics,
    }
