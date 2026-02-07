⚡ AI-Based Energy Waste Detection System

A production-ready full-stack application for intelligent energy waste detection using ML-powered reasoning, occupancy awareness, and cost-based recommendations.

🎯 Overview

The AI-Based Energy Waste Detection System combines machine learning with explainable AI to detect invisible energy waste in buildings.

Unlike traditional energy monitoring tools, this system:

Explains why energy waste is happening

Quantifies cost impact

Provides actionable recommendations with ROI

✨ Key Capabilities

🔍 Detects 4 types of energy waste

Phantom load

Post-occupancy waste

Inefficient usage

Normal operation

💡 Explainable AI with transparent reasoning chains

💰 Automatic cost calculations (daily / monthly / annual)

📊 Building-level aggregation & pattern analysis

🎯 Actionable recommendations with ROI estimates

🔄 Data-source agnostic

Smart meters

IoT sensors

BMS systems

CSV uploads

📁 Project Structure
energy_waste_demo/
│
├── Backend (Python / FastAPI)
│   ├── app.py                         # Main API server
│   ├── energy_waste_reasoning.py      # Waste detection reasoning engine
│   ├── ai_energy_analyst.py           # AI-powered energy analysis
│   ├── alert_recommendation_system.py # Alerts & recommendations
│   ├── data_ingestion_agent.py        # Data validation & normalization
│   ├── pattern_analysis_agent.py      # Pattern detection
│   ├── learning_adaptation_agent.py   # Adaptive learning system
│   └── requirements.txt               # Python dependencies
│
├── Frontend (React / TypeScript / Vite)
│   ├── src/
│   │   ├── pages/
│   │   │   ├── Dashboard.tsx
│   │   │   ├── Analysis.tsx
│   │   │   ├── DataUpload.tsx
│   │   │   ├── Predictor.tsx
│   │   │   ├── About.tsx
│   │   │   └── Documentation.tsx
│   │   ├── components/
│   │   │   ├── Navbar.tsx
│   │   │   ├── Footer.tsx
│   │   │   └── PredictionForm.tsx
│   │   ├── styles/
│   │   ├── App.tsx
│   │   └── main.tsx
│   ├── package.json
│   └── vite.config.ts
│
├── Data & Models
│   ├── models/
│   │   ├── xgb_energy_model.pkl
│   │   ├── label_encoders.pkl
│   │   └── feature_names.pkl
│   ├── appliances_consolidated.db     # SQLite DB (213M records)
│   └── appliances_sample_100k.csv
│
├── Scripts (Optional)
│   └── scripts/
│       ├── train_xgb_model.py
│       └── train_and_save_model.py
│
├── Documentation
│   ├── README.md
│   └── API_REFERENCE.md

⚡ Quick Start
Prerequisites

Python 3.11+

Node.js 18+

Git

1️⃣ Clone the Repository
git clone <repository-url>
cd energy_waste_demo

2️⃣ Backend Setup
pip install -r requirements.txt
python app.py


Backend API → http://localhost:8000

Swagger Docs → http://localhost:8000/docs

3️⃣ Frontend Setup
cd frontend
npm install
npm run dev


Frontend UI → http://localhost:5173

🔌 API Endpoints
Health Check
GET /health

Single Prediction
POST /predict

{
  "appliance_id": "fridge_207",
  "appliance_category": "kitchen",
  "hour": 14,
  "power_max": 1500.0
}

Waste Analysis
POST /analyze-waste

{
  "power_w": 1050,
  "occupancy_status": "unoccupied",
  "hour": 22,
  "season": "summer"
}

Building-Level Analysis
POST /analyze-building

{
  "analyses": [
    { "power_w": 1050, "occupancy_status": "occupied" },
    { "power_w": 2200, "occupancy_status": "unoccupied" }
  ]
}

Batch Prediction
POST /predict/batch

CSV Upload
POST /upload-csv
Content-Type: multipart/form-data


📘 See API_REFERENCE.md for full documentation.

🤖 AI Reasoning Engine
Waste Detection Types

Phantom Load
Devices consuming power when switched off

Post-Occupancy Waste
Appliances running after occupants leave

Inefficient Usage
Suboptimal configurations or misuse

Normal Operation
No waste detected

Key Features

✅ Explainable reasoning chains

✅ Cost-aware predictions

✅ ROI-based recommendations

✅ Risk scoring (Low → Critical)

✅ Adaptive learning per building

Example Response
{
  "waste_type": "phantom_load",
  "risk_level": "high",
  "cost_impact": {
    "daily_usd": 0.45,
    "monthly_usd": 13.50,
    "annual_usd": 162.00
  },
  "explainability": {
    "reasoning_chain": "Phantom load detected: device consuming 1050W while unoccupied.",
    "signal_strength": 0.92,
    "occupancy_mismatch": true
  },
  "recommended_actions": [
    "Unplug device when not in use",
    "Use smart power strips",
    "Enable sleep mode"
  ]
}

📊 Model Details

Algorithm: XGBoost Regression

Performance:

R² ≈ 0.75–0.85

RMSE ≈ 50–100W

Features: 12 engineered features

Training Data: 100K samples from 42 appliances

Inference Time: < 50 ms

🚀 Deployment
Local
python app.py

Production (Gunicorn)
pip install gunicorn
gunicorn app:app -w 4 -b 0.0.0.0:8000

Docker
FROM python:3.11
WORKDIR /app
COPY requirements.txt .
RUN pip install -r requirements.txt
COPY . .
CMD ["uvicorn", "app:app", "--host", "0.0.0.0", "--port", "8000"]

Cloud Platforms

AWS (EC2 / Lambda)

Google Cloud Run

Azure Container Instances

Railway / Heroku

🔧 Configuration

Backend: app.py

Frontend API URL: frontend/src/constants.tsx

Model Retraining: scripts/train_xgb_model.py

📈 Performance

🚀 20+ predictions/sec

🔁 100+ concurrent requests

🗄️ 213M database records (optimized)

📦 Model size: ~5–10 MB

🛠️ Development
Backend
pip install pytest pytest-cov black flake8
pytest
black .
flake8 .

Frontend
npm run dev
npm run build
npm run preview

📚 Documentation

📘 API Reference → API_REFERENCE.md

📕 Frontend Guide → frontend/README.md

🧪 Swagger UI → http://localhost:8000/docs

🤝 Contributing & Production Notes

For real-world deployment:

Add authentication & authorization

Implement rate limiting

Enable monitoring (Prometheus / Grafana)

Add centralized logging

Enable model versioning

Set up CI/CD pipeline

📄 License

MIT License — see LICENSE

🎓 Credits

Built using FastAPI, React, XGBoost, and modern web technologies.

📌 Project Status

Status: Production-ready demo

Version: 2.0.0

Last Updated: February 2026
