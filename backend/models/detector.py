"""
YOLO11s Object Detection Wrapper
Loads best.pt and performs shelf product detection
"""
import torch
from ultralytics import YOLO
from config import YOLO_MODEL_PATH, YOLO_CONFIDENCE_THRESHOLD, YOLO_IOU_THRESHOLD, YOLO_IMG_SIZE

class ShelfDetector:
    """YOLO-based shelf product detector using the trained best.pt model."""

    def __init__(self):
        self.model = None
        self.device = "cuda" if torch.cuda.is_available() else "cpu"

    def load(self):
        """Load the YOLO model."""
        print(f"[Detector] Loading YOLO model from {YOLO_MODEL_PATH} on {self.device}...")
        self.model = YOLO(YOLO_MODEL_PATH)
        print(f"[Detector] Model loaded successfully ✅")

    def detect(self, image_path: str, conf: float = None, iou: float = None):
        """
        Run detection on a shelf image.

        Args:
            image_path: Path to the shelf image
            conf: Confidence threshold (default from config)
            iou: IoU threshold for NMS (default from config)

        Returns:
            List of detections: [{"bbox": [x1,y1,x2,y2], "confidence": float, "class": int}]
        """
        if self.model is None:
            self.load()

        results = self.model.predict(
            source=image_path,
            conf=conf or YOLO_CONFIDENCE_THRESHOLD,
            iou=iou or YOLO_IOU_THRESHOLD,
            imgsz=YOLO_IMG_SIZE,
            device=self.device,
            verbose=False,
        )

        detections = []
        for result in results:
            boxes = result.boxes
            if boxes is not None:
                for i in range(len(boxes)):
                    bbox = boxes.xyxy[i].cpu().numpy().tolist()
                    confidence = float(boxes.conf[i].cpu().numpy())
                    cls = int(boxes.cls[i].cpu().numpy())
                    detections.append({
                        "bbox": [round(v, 2) for v in bbox],
                        "confidence": round(confidence, 4),
                        "class_id": cls,
                    })

        return detections, results

    def detect_from_numpy(self, image_np, conf: float = None, iou: float = None):
        """
        Run detection on a numpy array image.

        Args:
            image_np: Numpy array (BGR format from OpenCV)
            conf: Confidence threshold
            iou: IoU threshold

        Returns:
            List of detections and raw results
        """
        if self.model is None:
            self.load()

        results = self.model.predict(
            source=image_np,
            conf=conf or YOLO_CONFIDENCE_THRESHOLD,
            iou=iou or YOLO_IOU_THRESHOLD,
            imgsz=YOLO_IMG_SIZE,
            device=self.device,
            verbose=False,
        )

        detections = []
        for result in results:
            boxes = result.boxes
            if boxes is not None:
                for i in range(len(boxes)):
                    bbox = boxes.xyxy[i].cpu().numpy().tolist()
                    confidence = float(boxes.conf[i].cpu().numpy())
                    cls = int(boxes.cls[i].cpu().numpy())
                    detections.append({
                        "bbox": [round(v, 2) for v in bbox],
                        "confidence": round(confidence, 4),
                        "class_id": cls,
                    })

        return detections, results


# Global singleton instance
detector = ShelfDetector()
