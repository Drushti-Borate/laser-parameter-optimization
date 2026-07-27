from contextlib import asynccontextmanager
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import RedirectResponse
from .schemas import PredictionRequest, PredictionResponse
from .ml import ml_service

@asynccontextmanager
async def lifespan(app: FastAPI):
    # Startup logic
    print("Starting up FastAPI Prediction Service...")
    ml_service.load_artifacts()
    yield
    # Shutdown logic
    print("Shutting down FastAPI Prediction Service...")

app = FastAPI(
    title="Laser Parameter Optimization API",
    description="Backend prediction service for Nanosecond Laser Process Parameter Optimization",
    version="1.0.0",
    lifespan=lifespan
)

# Enable CORS for the frontend React application
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"], # In production, this should be restricted to the frontend URL
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/", include_in_schema=False)
def root():
    return RedirectResponse(url="/docs")

from .history import PredictionManager

@app.post("/predict", response_model=PredictionResponse, summary="Predict Laser Parameters", response_model_by_alias=True)
def predict(request: PredictionRequest):
    """
    Predict 6 target properties based on the given material and process parameters.
    """
    import time
    try:
        start_time = time.time()
        # Convert Pydantic model to dictionary by alias for ML input
        input_data = request.dict(by_alias=True)
        
        # Predict
        predictions = ml_service.predict(input_data)
        
        prediction_time_ms = (time.time() - start_time) * 1000
        
        # Save prediction
        PredictionManager.save_prediction(input_data, predictions, prediction_time_ms)
        
        # Return response
        return predictions
    
    except ValueError as e:
        raise HTTPException(status_code=400, detail=str(e))
    except RuntimeError as e:
        raise HTTPException(status_code=500, detail=str(e))
    except Exception as e:
        raise HTTPException(status_code=500, detail="Internal Server Error")

@app.get("/history", summary="Get all saved predictions")
def get_all_history():
    return PredictionManager.get_all_predictions()

@app.get("/history/{prediction_id}", summary="Get a specific prediction")
def get_prediction(prediction_id: str):
    record = PredictionManager.get_prediction(prediction_id)
    if not record:
        raise HTTPException(status_code=404, detail="Prediction not found")
    return record

@app.delete("/history/{prediction_id}", summary="Delete a specific prediction")
def delete_prediction(prediction_id: str):
    success = PredictionManager.delete_prediction(prediction_id)
    if not success:
        raise HTTPException(status_code=404, detail="Prediction not found")
    return {"message": "Deleted successfully"}

@app.delete("/history", summary="Delete all predictions")
def delete_all_history():
    count = PredictionManager.delete_all_predictions()
    return {"message": f"Deleted {count} predictions successfully"}
