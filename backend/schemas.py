from pydantic import BaseModel, Field

class PredictionRequest(BaseModel):
    Material: str = Field(..., description="Type of material", example="Titanium")
    Laser_Power_W: float = Field(..., alias="Laser Power (W)", description="Laser Power in Watts", example=40.0)
    Pulse_Frequency_Hz: float = Field(..., alias="Pulse Frequency (Hz)", description="Pulse Frequency in Hz", example=30000.0)
    Pulse_Duration_ns: float = Field(..., alias="Pulse Duration (ns)", description="Pulse Duration in nanoseconds", example=100.0)
    Scan_Speed_mm_min: float = Field(..., alias="Scan Speed (mm/min)", description="Scan Speed in mm/min", example=1200.0)
    Hatch_Spacing_um: float = Field(..., alias="Hatch Spacing (µm)", description="Hatch Spacing in µm", example=40.0)
    No_of_Passes: int = Field(..., alias="No. of Passes", description="Number of passes", example=3)
    Spot_Diameter_um: float = Field(..., alias="Spot Diameter (µm)", description="Spot Diameter in µm", example=50.0)

class PredictionResponse(BaseModel):
    Dimple_Diameter_um: float = Field(..., alias="Dimple Diameter (µm)", description="Predicted Dimple Diameter in µm")
    Dimple_Depth_um: float = Field(..., alias="Dimple Depth (µm)", description="Predicted Dimple Depth in µm")
    HAZ_um: float = Field(..., alias="HAZ (µm)", description="Predicted Heat Affected Zone (HAZ) in µm")
    Spatter_Index: float = Field(..., alias="Spatter Index", description="Predicted Spatter Index")
    Surface_Roughness_Ra_um: float = Field(..., alias="Surface Roughness Ra (µm)", description="Predicted Surface Roughness Ra in µm")
    MRR_mm3_min: float = Field(..., alias="MRR (mm3/min)", description="Predicted Material Removal Rate in mm3/min")
