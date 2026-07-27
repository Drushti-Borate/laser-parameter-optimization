import os
import json
import joblib
import numpy as np
from pydantic import ValidationError

# Determine absolute path to the models directory
BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
MODEL_DIR = os.path.join(BASE_DIR, "model")

class MLService:
    def __init__(self):
        self.model = None
        self.scaler = None
        self.encoder = None
        self.features = []
        self.targets = []
        self.is_loaded = False

    def load_artifacts(self):
        if self.is_loaded:
            return
            
        print("Loading ML artifacts from:", MODEL_DIR)
        
        try:
            self.model = joblib.load(os.path.join(MODEL_DIR, "best_model.joblib"))
            self.encoder = joblib.load(os.path.join(MODEL_DIR, "material_encoder.joblib"))
            self.scaler = joblib.load(os.path.join(MODEL_DIR, "scaler.joblib"))
            
            with open(os.path.join(MODEL_DIR, "feature_columns.json"), "r") as f:
                columns_data = json.load(f)
                self.features = columns_data.get("features", [])
                self.targets = columns_data.get("targets", [])
                
            self.is_loaded = True
            print("ML artifacts loaded successfully.")
        except Exception as e:
            print(f"Failed to load ML artifacts: {e}")
            raise RuntimeError(f"Could not load required model artifacts: {e}")

    def predict(self, input_data: dict) -> dict:
        if not self.is_loaded:
            raise RuntimeError("Model artifacts not loaded.")

        try:
            # Material Encoding
            material = input_data.get("Material")
            if material not in self.encoder.classes_:
                raise ValueError(f"Unknown material: {material}. Supported materials: {list(self.encoder.classes_)}")
            
            encoded_material = self.encoder.transform([material])[0]
            
            # Prepare feature vector in correct order
            feature_vector = []
            for feature in self.features:
                if feature == "Material":
                    feature_vector.append(encoded_material)
                else:
                    feature_vector.append(input_data.get(feature))
                    
            X = np.array([feature_vector])
            
            # Scale features
            if self.scaler:
                X_scaled = self.scaler.transform(X)
            else:
                X_scaled = X
                
            # Predict
            predictions = self.model.predict(X_scaled)[0]
            
            # Map predictions to target names
            result = {}
            for i, target in enumerate(self.targets):
                result[target] = float(predictions[i])
                
            return result
            
        except ValueError as e:
            raise e
        except Exception as e:
            raise RuntimeError(f"Prediction failed: {e}")

ml_service = MLService()
