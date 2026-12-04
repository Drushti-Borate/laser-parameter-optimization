<div align="center">

# 🔬 Laser Parameter Optimization
### Machine Learning–Powered Prediction & Analytics Platform

![Python](https://img.shields.io/badge/Python-3776AB?style=for-the-badge&logo=python&logoColor=white)
![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react)
![FastAPI](https://img.shields.io/badge/FastAPI-009688?style=for-the-badge&logo=fastapi&logoColor=white)
![Scikit-learn](https://img.shields.io/badge/Scikit--learn-F7931E?style=for-the-badge&logo=scikitlearn&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![R2](https://img.shields.io/badge/Reported_R%C2%B2-0.9745-success?style=for-the-badge)

**Predict • Analyze • Visualize • Report**

[Overview](#-project-overview) · [Features](#-key-features) · [Performance](#-model-performance) · [Setup](#-getting-started) · [Author](#-author)

</div>

---

## 🎯 Project Overview

A full-stack machine learning application for studying nanosecond laser material processing through data-driven prediction. It combines a React dashboard, a FastAPI prediction service and trained regression models to estimate six physical process outcomes from eight input features.

The project brings predictive analytics, model comparison, historical records and report generation into a single interface for academic and research exploration.

> **Scope:** This application estimates outcomes from supplied inputs. It does not implement an automatic parameter-search optimizer or directly control laser equipment. Predictions are research estimates, not validated operating instructions.

## ✨ Key Features

| Feature | Description |
|---|---|
| 🤖 ML prediction | Multi-output regression using saved model artifacts |
| 📊 Interactive dashboard | Prediction cards, summary tables and analytical charts |
| 🧠 Model comparison | Three ensemble regression approaches evaluated during training |
| 📈 Feature importance | Reference visualization using predefined tree-model importance values |
| 🗂️ Prediction history | Search, view, reload and delete saved prediction records |
| 📄 PDF reports | Export visual prediction reports |
| 📥 CSV export | Export structured prediction data |
| ⚡ REST API | FastAPI service with interactive Swagger documentation |
| 🕒 Performance feedback | Prediction duration, loading state and error handling |

## 🛠️ Technology Stack

| Layer | Technologies |
|---|---|
| Frontend | React 19, Vite, CSS, Lucide React |
| Backend | Python, FastAPI, Pydantic, Uvicorn |
| Machine learning | Scikit-learn, NumPy, Pandas, Joblib |
| Visualization | Chart.js, React Chart.js 2 |
| Reporting | jsPDF, html2canvas, CSV |
| Communication | Axios, REST API, JSON |
| Storage | Excel dataset, local JSON prediction records |

## 🧠 Machine Learning Models

The training pipeline compares **Random Forest Regressor**, **Extra Trees Regressor** and **Gradient Boosting Regressor** (wrapped in `MultiOutputRegressor`). It uses categorical encoding, feature scaling and an 80:20 train/test split with a fixed random seed. The model with the highest R² score is saved along with preprocessing artifacts.

## 📊 Model Performance

Results recorded in `model/training_metrics.json`:

| Model | R² ↑ | MAE ↓ | RMSE ↓ |
|---|---:|---:|---:|
| Random Forest | 0.8833 | 1.5548 | 2.4330 |
| Extra Trees | 0.8842 | 1.4667 | 2.2823 |
| 🏆 **Gradient Boosting** | **0.9745** | **0.8104** | **1.2368** |

**Selected model:** Gradient Boosting Regressor.

> These are stored experimental metrics, not independently reproduced results or a classification accuracy percentage. The existing training script fits preprocessing before splitting the data; a future evaluation should fit preprocessing only on training data and validate on independent samples. Aggregate errors combine targets with different units.

## 🏗️ System Architecture

## 🏗️ System Architecture

```mermaid
graph TD
    A["React Dashboard"] --> B["FastAPI REST Service"]
    B --> C["ML Inference Service"]
    D["Saved Model Artifacts"] --> C
    C --> B
    B --> E["JSON History Storage"]
    B --> A
    A --> F["Charts and Reports"]

    style A fill:#2563eb,color:#fff
    style B fill:#059669,color:#fff
    style C fill:#7c3aed,color:#fff
    style D fill:#d97706,color:#fff
    style E fill:#475569,color:#fff
    style F fill:#db2777,color:#fff
```

## 📂 Project Structure

```text
laser-parameter-optimization/
├── backend/
│   ├── main.py              # REST API
│   ├── ml.py                # Model inference service
│   ├── schemas.py           # Request and response schemas
│   ├── history.py           # Prediction history management
│   └── data/predictions/    # Saved JSON records
├── dataset/
│   └── laser_dataset.xlsx   # Dataset
├── frontend/
│   ├── src/
│   │   ├── components/      # Dashboard and history UI
│   │   ├── utils/           # PDF and CSV export
│   │   └── App.jsx
│   └── package.json
├── model/
│   ├── train.py             # Training pipeline
│   ├── best_model.joblib
│   ├── material_encoder.joblib
│   ├── scaler.joblib
│   ├── feature_columns.json
│   └── training_metrics.json
├── test_payload.json
└── README.md
```

## 🚀 Getting Started

### Prerequisites

Python, pip, Node.js compatible with Vite 8, and npm. Use a Python/scikit-learn environment compatible with the saved artifacts. The repository does not currently include pinned Python dependencies.

Open a terminal in the downloaded repository root.

### 1. Backend

```bash
python -m venv .venv
```

Activate the environment on Windows PowerShell with `.venv\Scripts\Activate.ps1`, or on macOS/Linux with `source .venv/bin/activate`.

```bash
python -m pip install fastapi uvicorn pydantic numpy pandas scikit-learn joblib openpyxl
python -m uvicorn backend.main:app --reload
```

### 2. Frontend

In a separate terminal:

```bash
cd frontend
npm ci
npm run dev
```

| Service | Local URL |
|---|---|
| Dashboard | http://localhost:5173 |
| Backend | http://localhost:8000 |
| Swagger UI | http://localhost:8000/docs |
| ReDoc | http://localhost:8000/redoc |

The frontend currently uses a hardcoded localhost backend URL. These instructions describe the intended local development setup; execution has not been verified for this README.

## 📡 API Documentation

| Method | Endpoint | Purpose |
|---|---|---|
| POST | `/predict` | Generate and save a prediction |
| GET | `/history` | List saved predictions |
| GET | `/history/{prediction_id}` | Retrieve a saved record |
| DELETE | `/history/{prediction_id}` | Delete a saved record |
| DELETE | `/history` | Clear prediction history |

## 📈 Future Enhancements

- Independent model validation and improved evaluation methodology
- Version-pinned Python dependencies and automated tests
- Configurable backend URL and restricted production CORS
- Authentication and database-backed prediction history
- Dynamic model metrics and feature-importance reporting

## 👩‍💻 Author

**Drushti Borate**  
Project author

## 📜 License

No license file is included in the supplied repository. Review ownership and licensing before redistribution.

---

<div align="center">

### ⭐ If you find this project useful, consider giving it a star!

**Built with Python, React & Machine Learning.**

</div>
