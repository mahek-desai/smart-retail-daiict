"""
ResNet50 Product Classifier Wrapper
Loads best_model.pth for fine-grained product classification (43 classes)
"""
import torch
import torch.nn as nn
from torchvision import transforms, models
from PIL import Image
import numpy as np

from config import RESNET_MODEL_PATH, RESNET_NUM_CLASSES, RESNET_INPUT_SIZE, GROCERY_CLASSES


class ProductClassifier:
    """ResNet50-based product classifier using best_model.pth (Grocery Store Dataset)."""

    def __init__(self):
        self.model = None
        self.device = "cuda" if torch.cuda.is_available() else "cpu"
        self.classes = GROCERY_CLASSES
        self.transform = transforms.Compose([
            transforms.Resize((RESNET_INPUT_SIZE, RESNET_INPUT_SIZE)),
            transforms.ToTensor(),
            transforms.Normalize(
                mean=[0.485, 0.456, 0.406],
                std=[0.229, 0.224, 0.225]
            ),
        ])

    def load(self):
        """Load the ResNet50 classification model."""
        print(f"[Classifier] Loading ResNet50 from {RESNET_MODEL_PATH} on {self.device}...")

        # Build model architecture matching training
        model = models.resnet50(weights=None)

        # Match the modified fc from training notebook:
        # nn.Linear(2048, 256) -> ReLU -> Dropout(0.5) -> nn.Linear(256, 43)
        model.fc = nn.Sequential(
            nn.Linear(model.fc.in_features, 256),
            nn.ReLU(),
            nn.Dropout(0.5),
            nn.Linear(256, RESNET_NUM_CLASSES),
        )

        # Load trained weights
        state_dict = torch.load(RESNET_MODEL_PATH, map_location=self.device, weights_only=True)
        model.load_state_dict(state_dict)
        model.to(self.device)
        model.eval()
        self.model = model
        print(f"[Classifier] Model loaded successfully ✅ ({RESNET_NUM_CLASSES} classes)")

    def classify(self, image: Image.Image, top_k: int = 3):
        """
        Classify a single product crop.

        Args:
            image: PIL Image (product crop from YOLO detection)
            top_k: Number of top predictions to return

        Returns:
            List of {"class": str, "confidence": float}
        """
        if self.model is None:
            self.load()

        # Preprocess
        img_tensor = self.transform(image).unsqueeze(0).to(self.device)

        # Inference
        with torch.no_grad():
            outputs = self.model(img_tensor)
            probabilities = torch.softmax(outputs, dim=1)
            top_probs, top_indices = torch.topk(probabilities, top_k)

        results = []
        for i in range(top_k):
            idx = top_indices[0][i].item()
            prob = top_probs[0][i].item()
            class_name = self.classes[idx] if idx < len(self.classes) else f"Class_{idx}"
            results.append({
                "class": class_name,
                "class_id": idx,
                "confidence": round(prob, 4),
            })

        return results

    def classify_batch(self, images: list, top_k: int = 1):
        """
        Classify a batch of product crops.

        Args:
            images: List of PIL Images
            top_k: Number of top predictions per image

        Returns:
            List of classification results per image
        """
        if self.model is None:
            self.load()

        if not images:
            return []

        # Batch preprocessing
        batch = torch.stack([self.transform(img) for img in images]).to(self.device)

        # Inference
        with torch.no_grad():
            outputs = self.model(batch)
            probabilities = torch.softmax(outputs, dim=1)

        all_results = []
        for i in range(len(images)):
            top_probs, top_indices = torch.topk(probabilities[i], top_k)
            preds = []
            for j in range(top_k):
                idx = top_indices[j].item()
                prob = top_probs[j].item()
                class_name = self.classes[idx] if idx < len(self.classes) else f"Class_{idx}"
                preds.append({
                    "class": class_name,
                    "class_id": idx,
                    "confidence": round(prob, 4),
                })
            all_results.append(preds)

        return all_results


# Global singleton instance
classifier = ProductClassifier()
