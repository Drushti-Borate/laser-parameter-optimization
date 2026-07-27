import os
import json
import pandas as pd
import numpy as np
import joblib
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import LabelEncoder, StandardScaler
from sklearn.ensemble import RandomForestRegressor, ExtraTreesRegressor, GradientBoostingRegressor
from sklearn.multioutput import MultiOutputRegressor
from sklearn.metrics import r2_score, mean_absolute_error, mean_squared_error

def main():
    print("Starting ML Model Training Pipeline...")
    
    # Define paths
    base_dir = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
    dataset_path = os.path.join(base_dir, 'dataset', 'laser_dataset.xlsx')
    model_dir = os.path.join(base_dir, 'model')
    os.makedirs(model_dir, exist_ok=True)
    
    # Load dataset
    if not os.path.exists(dataset_path):
        raise FileNotFoundError(f"Dataset not found at {dataset_path}")
    
    print("Loading dataset...")
    df = pd.read_excel(dataset_path)
    
    # Define features and targets
    features = [
        "Material",
        "Laser Power (W)",
        "Pulse Frequency (Hz)",
        "Pulse Duration (ns)",
        "Scan Speed (mm/min)",
        "Hatch Spacing (µm)",
        "No. of Passes",
        "Spot Diameter (µm)"
    ]
    
    targets = [
        "Dimple Diameter (µm)",
        "Dimple Depth (µm)",
        "HAZ (µm)",
        "Spatter Index",
        "Surface Roughness Ra (µm)",
        "MRR (mm3/min)"
    ]
    
    # Validate columns exist
    missing_cols = [col for col in features + targets if col not in df.columns]
    if missing_cols:
        raise ValueError(f"Missing columns in dataset: {missing_cols}")
    
    X = df[features].copy()
    y = df[targets].copy()
    
    # Encode 'Material' column
    print("Encoding categorical features...")
    le = LabelEncoder()
    X['Material'] = le.fit_transform(X['Material'])
    
    # Scaling numerical features
    print("Scaling features...")
    scaler = StandardScaler()
    # Scale all features (material is now encoded as numeric)
    X_scaled = scaler.fit_transform(X)
    
    # Train-test split (80-20)
    print("Splitting dataset into train and test sets (80-20)...")
    X_train, X_test, y_train, y_test = train_test_split(X_scaled, y, test_size=0.2, random_state=42)
    
    # Define models
    models = {
        "Random Forest Regressor": RandomForestRegressor(n_estimators=100, random_state=42),
        "Extra Trees Regressor": ExtraTreesRegressor(n_estimators=100, random_state=42),
        "Gradient Boosting Regressor": MultiOutputRegressor(GradientBoostingRegressor(random_state=42))
    }
    
    print("Training models...")
    metrics = {}
    best_model_name = None
    best_r2 = -float('inf')
    best_model = None
    
    for name, model in models.items():
        print(f"  Training {name}...")
        model.fit(X_train, y_train)
        y_pred = model.predict(X_test)
        
        # Evaluate
        r2 = r2_score(y_test, y_pred)
        mae = mean_absolute_error(y_test, y_pred)
        rmse = np.sqrt(mean_squared_error(y_test, y_pred))
        
        metrics[name] = {
            "R2 Score": r2,
            "MAE": mae,
            "RMSE": rmse
        }
        
        if r2 > best_r2:
            best_r2 = r2
            best_model_name = name
            best_model = model
            
    # Display comparison table
    print("\nModel Comparison:")
    print("-" * 65)
    print(f"{'Model Name':<30} | {'R² Score':<10} | {'MAE':<8} | {'RMSE':<8}")
    print("-" * 65)
    for name, m in metrics.items():
        print(f"{name:<30} | {m['R2 Score']:<10.4f} | {m['MAE']:<8.4f} | {m['RMSE']:<8.4f}")
    print("-" * 65)
    
    # Save artifacts
    print("\nSaving best model and preprocessing artifacts...")
    joblib.dump(best_model, os.path.join(model_dir, 'best_model.joblib'))
    joblib.dump(le, os.path.join(model_dir, 'material_encoder.joblib'))
    joblib.dump(scaler, os.path.join(model_dir, 'scaler.joblib'))
    
    with open(os.path.join(model_dir, 'feature_columns.json'), 'w') as f:
        json.dump({"features": features, "targets": targets}, f, indent=4)
        
    with open(os.path.join(model_dir, 'training_metrics.json'), 'w') as f:
        json.dump({"metrics": metrics, "best_model": best_model_name}, f, indent=4)
        
    print("\nTraining completed successfully.")
    print("Best model selected.")
    print("Files saved successfully.")

if __name__ == "__main__":
    try:
        main()
    except Exception as e:
        print(f"An error occurred during training: {e}")
