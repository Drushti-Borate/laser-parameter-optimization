import os
import json
import glob
from datetime import datetime

DATA_DIR = os.path.join(os.path.dirname(__file__), "data", "predictions")

class PredictionManager:
    @staticmethod
    def _ensure_dir():
        if not os.path.exists(DATA_DIR):
            os.makedirs(DATA_DIR)

    @staticmethod
    def _get_next_id():
        PredictionManager._ensure_dir()
        files = glob.glob(os.path.join(DATA_DIR, "PRED-*.json"))
        max_num = 0
        for f in files:
            basename = os.path.basename(f)
            # Format: PRED-0001.json
            try:
                num_str = basename.replace("PRED-", "").replace(".json", "")
                num = int(num_str)
                if num > max_num:
                    max_num = num
            except ValueError:
                continue
        next_num = max_num + 1
        return f"PRED-{next_num:04d}"

    @staticmethod
    def save_prediction(inputs: dict, outputs: dict, prediction_time_ms: float = 0.0, model_name: str = "Gradient Boosting Regressor"):
        PredictionManager._ensure_dir()
        
        pred_id = PredictionManager._get_next_id()
        now = datetime.now()
        
        record = {
            "prediction_id": pred_id,
            "timestamp": now.isoformat(),
            "model_name": model_name,
            "prediction_time": f"{prediction_time_ms:.2f} ms",
            "inputs": inputs,
            "outputs": outputs,
            "model_info": {
                "algorithm": "Gradient Boosting Regression",
                "optimized_for": "Nanosecond Laser Processing",
                "accuracy": "High"
            },
            "status": "Success"
        }
        
        filepath = os.path.join(DATA_DIR, f"{pred_id}.json")
        with open(filepath, "w", encoding="utf-8") as f:
            json.dump(record, f, indent=4)
            
        return record

    @staticmethod
    def get_all_predictions():
        PredictionManager._ensure_dir()
        files = glob.glob(os.path.join(DATA_DIR, "PRED-*.json"))
        records = []
        for f in files:
            try:
                with open(f, "r", encoding="utf-8") as file:
                    data = json.load(file)
                    records.append(data)
            except Exception as e:
                print(f"Error reading {f}: {e}")
                continue
                
        # Sort newest first
        records.sort(key=lambda x: x.get("timestamp", ""), reverse=True)
        return records

    @staticmethod
    def get_prediction(prediction_id: str):
        filepath = os.path.join(DATA_DIR, f"{prediction_id}.json")
        if not os.path.exists(filepath):
            return None
        with open(filepath, "r", encoding="utf-8") as file:
            return json.load(file)

    @staticmethod
    def delete_prediction(prediction_id: str):
        filepath = os.path.join(DATA_DIR, f"{prediction_id}.json")
        if os.path.exists(filepath):
            os.remove(filepath)
            return True
        return False

    @staticmethod
    def delete_all_predictions():
        PredictionManager._ensure_dir()
        files = glob.glob(os.path.join(DATA_DIR, "PRED-*.json"))
        count = 0
        for f in files:
            try:
                os.remove(f)
                count += 1
            except Exception:
                pass
        return count
