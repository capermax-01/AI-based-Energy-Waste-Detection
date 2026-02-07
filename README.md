# AI-Based Energy Waste Detection System

A production-ready full-stack application for intelligent energy waste detection using ML-powered reasoning, occupancy awareness, and cost-based recommendations.

## 🎯 Overview

This system combines machine learning with explainable AI to detect invisible energy waste in buildings. Unlike traditional monitoring tools, it provides transparent reasoning chains, actionable recommendations, and ROI calculations for every waste detection.

**Key Capabilities:**
- 🔍 Detects 4 types of energy waste (phantom load, post-occupancy, inefficient usage)
- 💡 Explainable AI with transparent reasoning chains
- 💰 Automatic cost impact calculations (daily/monthly/annual)
- 📊 Building-level aggregation and pattern analysis
- 🎯 Actionable recommendations with ROI estimates
- 🔄 Data source agnostic (smart meters, IoT sensors, BMS systems)

## 📁 Project Structure

```
energy_waste_demo/
├── Backend (Python/FastAPI)
│   ├── app.py                              # Main API server
│   ├── energy_waste_reasoning.py           # Waste detection reasoning engine
│   ├── ai_energy_analyst.py                # AI-powered energy analysis
│   ├── alert_recommendation_system.py      # Alert generation & recommendations
│   ├── data_ingestion_agent.py             # Data validation & normalization
│   ├── pattern_analysis_agent.py           # Pattern detection
│   ├── learning_adaptation_agent.py        # Adaptive learning system
│   └── requirements.txt                    # Python dependencies
│
├── Frontend (React/TypeScript/Vite)
│   ├── src/
│   │   ├── pages/
│   │   │   ├── Dashboard.tsx               # Main insights dashboard
│   │   │   ├── Analysis.tsx                # Waste analysis interface
│   │   │   ├── DataUpload.tsx              # CSV data upload
│   │   │   ├── Predictor.tsx               # Single prediction form
│   │   │   ├── About.tsx                   # Project information
│   │   │   └── Documentation.tsx           # API documentation
│   │   ├── components/
│   │   │   ├── Navbar.tsx                  # Navigation bar
│   │   │   ├── Footer.tsx                  # Footer component
│   │   │   └── PredictionForm.tsx          # Prediction form
│   │   ├── styles/                         # CSS styling
│   │   ├── App.tsx                         # Main app component
│   │   └── main.tsx                        # Entry point
│   ├── package.json
│   └── vite.config.ts
│
├── Data & Models
│   ├── models/
│   │   ├── xgb_energy_model.pkl            # Trained XGBoost model
│   │   ├── label_encoders.pkl              # Category encoders
│   │   └── feature_names.pkl               # Feature metadata
│   ├── appliances_consolidated.db          # SQLite database (213M records)
│   └── appliances_sample_100k.csv          # Sample data
│
├── Scripts (Optional)
│   └── scripts/
│       ├── train_xgb_model.py              # Model training
│       └── train_and_save_model.py         # Alternative training script
│
└── Documentation
    ├── README.md                           # This file
    └── API_REFERENCE.md                    # API documentation
```

## ⚡ Quick Start

### Prerequisites
- Python 3.11+
- Node.js 18+
- Git

### 1. Clone Repository
```bash
git clone <repository-url>
cd energy_waste_demo
```

### 2. Backend Setup
```bash
# Install Python dependencies
pip install -r requirements.txt

# Start FastAPI server (http://localhost:8000)
python app.py
```

### 3. Frontend Setup (New Terminal)
```bash
cd frontend

# Install dependencies
npm install

# Start development server (http://localhost:5173)
npm run dev
```

### 4. Access Application
- **Frontend UI:** http://localhost:5173
- **Backend API:** http://localhost:8000
- **API Docs:** http://localhost:8000/docs

## 🔌 API Endpoints

### Core Endpoints

**Health Check**
```bash
GET /health
```

**Single Prediction**
```bash
POST /predict
{
  "appliance_id": "fridge_207",
  "appliance_category": "kitchen",
  "hour": 14,
  "power_max": 1500.0,
  ...
}
```

**Waste Analysis**
```bash
POST /analyze-waste
{
  "power_w": 1050.0,
  "occupancy_status": "unoccupied",
  "hour": 22,
  "season": "summer"
}
```

**Building-Level Analysis**
```bash
POST /analyze-building
{
  "analyses": [
    {"power_w": 1050, "occupancy_status": "occupied", ...},
    {"power_w": 2200, "occupancy_status": "unoccupied", ...}
  ]
}
```

**Batch Prediction**
```bash
POST /predict/batch
{
  "predictions": [...]
}
```

**CSV Data Upload**
```bash
POST /upload-csv
Content-Type: multipart/form-data
```

See [API_REFERENCE.md](API_REFERENCE.md) for complete documentation.

## 🤖 AI Reasoning Engine

### Waste Detection Types

1. **Phantom Load** - Devices consuming power while powered off
2. **Post-Occupancy Waste** - Appliances running after people leave
3. **Inefficient Usage** - Suboptimal settings or misuse
4. **Normal Operation** - No waste detected

### Key Features

✅ **Explainable AI** - Transparent reasoning chains for every detection  
✅ **Cost-Aware** - Automatic daily/monthly/annual cost calculations  
✅ **Actionable** - Specific recommendations with ROI estimates  
✅ **Risk Scoring** - Low/Medium/High/Critical severity levels  
✅ **Pattern Learning** - Adapts to building-specific usage patterns  

### Example Response
```json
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
```

## 📊 Model Details

**Algorithm:** XGBoost Regression  
**Performance:** R² ~0.75-0.85, RMSE ~50-100W  
**Features:** 12 engineered features (temporal, categorical, statistical)  
**Training Data:** 100K samples from 42 appliances  
**Inference Time:** <50ms per prediction  

## 🚀 Deployment

### Local Development
```bash
python app.py
```

### Production (Gunicorn)
```bash
pip install gunicorn
gunicorn app:app -w 4 -b 0.0.0.0:8000
```

### Docker
```dockerfile
FROM python:3.11
WORKDIR /app
COPY requirements.txt .
RUN pip install -r requirements.txt
COPY . .
CMD ["uvicorn", "app:app", "--host", "0.0.0.0", "--port", "8000"]
```

### Cloud Deployment
- AWS Lambda / EC2
- Google Cloud Run
- Azure Container Instances
- Heroku / Railway

## 🔧 Configuration

**Backend:** Edit `app.py` for API settings  
**Frontend:** Edit `frontend/src/constants.tsx` for API URL  
**Model:** Retrain using `scripts/train_xgb_model.py`  

## 📈 Performance

- **API Throughput:** 20+ predictions/second
- **Concurrent Requests:** 100+ connections
- **Database:** 213M records, optimized queries
- **Model Size:** ~5-10 MB

## 🛠️ Development

### Backend Development
```bash
# Install dev dependencies
pip install pytest pytest-cov black flake8

# Run tests
pytest

# Format code
black .

# Lint
flake8 .
```

### Frontend Development
```bash
cd frontend

# Development server with hot reload
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## 📚 Documentation

- **API Reference:** [API_REFERENCE.md](API_REFERENCE.md)
- **Frontend Guide:** [frontend/README.md](frontend/README.md)
- **Swagger UI:** http://localhost:8000/docs (when server running)

## 🤝 Contributing

This is a demonstration project. For production use:
1. Add authentication/authorization
2. Implement rate limiting
3. Set up monitoring (Prometheus/Grafana)
4. Add comprehensive logging
5. Implement model versioning
6. Set up CI/CD pipeline

## 📄 License

MIT License - See LICENSE file for details

## 🎓 Credits

Built with FastAPI, React, XGBoost, and modern web technologies.

---

**Status:** Production-ready demo  
**Last Updated:** February 2026  
**Version:** 2.0.0
#   A I - b a s e d - E n e r g y - W a s t e - D e t e c t i o n  
 