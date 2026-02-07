# Quick Deployment Guide

## 🚀 Get Started in 5 Minutes

### Prerequisites Check
```bash
# Check Python version (need 3.11+)
python --version

# Check Node.js version (need 18+)
node --version

# Check npm
npm --version
```

---

## 📦 Installation

### Step 1: Install Backend Dependencies
```bash
# In project root
pip install -r requirements.txt
```

Expected output:
```
Successfully installed fastapi-0.104.1 uvicorn-0.24.0 xgboost-2.0.3 ...
```

### Step 2: Install Frontend Dependencies
```bash
cd frontend
npm install
```

Expected output:
```
added 150 packages in 30s
```

---

## ▶️ Running the Application

### Terminal 1: Start Backend
```bash
# In project root
python app.py
```

Expected output:
```
================================================================================
AI-BASED ENERGY WASTE DETECTION API - STARTING
================================================================================
✓ XGBoost model loaded successfully
✓ Reasoning engine initialized
✓ Alert system ready
================================================================================
INFO:     Uvicorn running on http://0.0.0.0:8000
```

### Terminal 2: Start Frontend
```bash
# In frontend folder
npm run dev
```

Expected output:
```
  VITE v6.2.0  ready in 500 ms

  ➜  Local:   http://localhost:5173/
  ➜  Network: use --host to expose
```

---

## ✅ Verify Installation

### 1. Check Backend Health
Open browser: http://localhost:8000/health

Expected response:
```json
{
  "status": "healthy",
  "model_loaded": true,
  "timestamp": "2026-02-07T..."
}
```

### 2. Check API Documentation
Open browser: http://localhost:8000/docs

You should see Swagger UI with all API endpoints.

### 3. Check Frontend
Open browser: http://localhost:5173

You should see the Energy Waste Detection dashboard.

---

## 🧪 Quick Test

### Test 1: Single Prediction
```bash
curl -X POST "http://localhost:8000/predict" \
  -H "Content-Type: application/json" \
  -d '{
    "appliance_id": "fridge_207",
    "appliance_category": "kitchen",
    "hour": 14,
    "day_of_week": 2,
    "day_of_month": 15,
    "month": 6,
    "quarter": 2,
    "is_weekend": 0,
    "power_max": 1500.0,
    "power_rolling_mean_24": 1000.0,
    "power_rolling_std_24": 200.0
  }'
```

### Test 2: Waste Analysis
```bash
curl -X POST "http://localhost:8000/analyze-waste" \
  -H "Content-Type: application/json" \
  -d '{
    "power_w": 1050.0,
    "occupancy_status": "unoccupied",
    "hour": 22,
    "season": "summer"
  }'
```

---

## 🐳 Docker Deployment (Optional)

### Create Dockerfile
```dockerfile
FROM python:3.11-slim

WORKDIR /app

# Install dependencies
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

# Copy application
COPY *.py .
COPY models/ models/

# Expose port
EXPOSE 8000

# Run application
CMD ["uvicorn", "app:app", "--host", "0.0.0.0", "--port", "8000"]
```

### Build and Run
```bash
# Build image
docker build -t energy-waste-api .

# Run container
docker run -p 8000:8000 energy-waste-api
```

---

## 🌐 Production Deployment

### Option 1: Traditional Server
```bash
# Install gunicorn
pip install gunicorn

# Run with 4 workers
gunicorn app:app -w 4 -k uvicorn.workers.UvicornWorker -b 0.0.0.0:8000
```

### Option 2: Cloud Platforms

**AWS Lambda:**
- Use AWS Lambda + API Gateway
- Package with Mangum adapter

**Google Cloud Run:**
```bash
gcloud run deploy energy-waste-api \
  --source . \
  --platform managed \
  --region us-central1
```

**Heroku:**
```bash
# Create Procfile
echo "web: uvicorn app:app --host 0.0.0.0 --port \$PORT" > Procfile

# Deploy
git push heroku main
```

**Railway:**
- Connect GitHub repository
- Railway auto-detects Python app
- Deploys automatically

---

## 🔧 Configuration

### Backend Configuration
Edit `app.py`:
```python
# Change port
if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)  # Change port here
```

### Frontend Configuration
Edit `frontend/src/constants.tsx`:
```typescript
export const API_BASE_URL = "http://localhost:8000";  // Change API URL
```

### Environment Variables
Create `.env` file:
```bash
# Backend
COST_PER_KWH=8.0
MODEL_PATH=models/xgb_energy_model.pkl

# Frontend
VITE_API_URL=http://localhost:8000
```

---

## 📊 Monitoring

### Check API Logs
```bash
# Backend logs show in terminal
# Look for:
# - Request logs
# - Error messages
# - Performance metrics
```

### Check Frontend Logs
```bash
# Open browser console (F12)
# Look for:
# - API call responses
# - JavaScript errors
# - Network requests
```

---

## 🐛 Troubleshooting

### Backend Issues

**Problem:** Model not loading
```bash
# Check if model files exist
ls models/

# Should see:
# xgb_energy_model.pkl
# label_encoders.pkl
# feature_names.pkl
```

**Problem:** Port already in use
```bash
# Change port in app.py or kill process
# Windows:
netstat -ano | findstr :8000
taskkill /PID <PID> /F

# Linux/Mac:
lsof -ti:8000 | xargs kill -9
```

### Frontend Issues

**Problem:** Cannot connect to API
- Check if backend is running on http://localhost:8000
- Check CORS settings in app.py
- Verify API_BASE_URL in frontend/src/constants.tsx

**Problem:** Build errors
```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
```

---

## 📚 Next Steps

1. ✅ Application running locally
2. 📖 Read [API_REFERENCE.md](API_REFERENCE.md) for API details
3. 🎨 Customize frontend styling in `frontend/src/styles/`
4. 🔧 Configure environment variables
5. 🚀 Deploy to production
6. 📊 Set up monitoring and logging
7. 🔒 Add authentication (if needed)

---

## 🎉 Success!

Your energy waste detection system is now running!

- **Frontend:** http://localhost:5173
- **Backend API:** http://localhost:8000
- **API Docs:** http://localhost:8000/docs

**Happy detecting! 🔋⚡**
