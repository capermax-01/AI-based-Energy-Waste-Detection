# Deployment Checklist

Use this checklist to ensure a smooth deployment of your energy waste detection system.

---

## ✅ Pre-Deployment Checklist

### 1. Local Testing
- [ ] Backend runs without errors (`python app.py`)
- [ ] Frontend runs without errors (`npm run dev`)
- [ ] All API endpoints respond correctly
- [ ] Database is accessible and intact
- [ ] Model files are present and loading correctly

### 2. Code Quality
- [ ] No Python syntax errors (verified ✅)
- [ ] No TypeScript compilation errors (verified ✅)
- [ ] All dependencies are documented in requirements.txt
- [ ] All frontend dependencies in package.json
- [ ] .gitignore is properly configured

### 3. Documentation
- [ ] README.md is up to date (verified ✅)
- [ ] API_REFERENCE.md is complete (verified ✅)
- [ ] QUICK_DEPLOY.md is available (verified ✅)
- [ ] All code comments are clear and helpful

### 4. Security (⚠️ Add Before Production)
- [ ] Add authentication/authorization
- [ ] Implement rate limiting
- [ ] Set up HTTPS/SSL certificates
- [ ] Configure CORS properly for production
- [ ] Remove debug mode and verbose logging
- [ ] Secure environment variables
- [ ] Add input validation and sanitization

---

## 🚀 Deployment Steps

### Step 1: Prepare Environment
```bash
# Create production environment
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate

# Install dependencies
pip install -r requirements.txt
```

### Step 2: Configure Environment Variables
```bash
# Create .env file
cat > .env << EOF
# Backend Configuration
COST_PER_KWH=8.0
MODEL_PATH=models/xgb_energy_model.pkl
API_HOST=0.0.0.0
API_PORT=8000

# Frontend Configuration
VITE_API_URL=https://your-api-domain.com

# Security (add your own values)
SECRET_KEY=your-secret-key-here
JWT_SECRET=your-jwt-secret-here
EOF
```

### Step 3: Build Frontend
```bash
cd frontend
npm install
npm run build
```

### Step 4: Test Production Build
```bash
# Test backend
python app.py

# Test frontend build
cd frontend
npm run preview
```

### Step 5: Deploy Backend

#### Option A: Traditional Server
```bash
# Install gunicorn
pip install gunicorn

# Run with 4 workers
gunicorn app:app -w 4 -k uvicorn.workers.UvicornWorker -b 0.0.0.0:8000
```

#### Option B: Docker
```bash
# Build image
docker build -t energy-waste-api .

# Run container
docker run -d -p 8000:8000 --name energy-api energy-waste-api
```

#### Option C: Cloud Platform
- **AWS:** Use Elastic Beanstalk or Lambda
- **Google Cloud:** Use Cloud Run
- **Azure:** Use App Service
- **Heroku:** Use Heroku CLI
- **Railway:** Connect GitHub repo

### Step 6: Deploy Frontend

#### Option A: Static Hosting
```bash
# Build frontend
cd frontend
npm run build

# Deploy to:
# - Vercel: vercel deploy
# - Netlify: netlify deploy
# - AWS S3: aws s3 sync dist/ s3://your-bucket
```

#### Option B: Same Server as Backend
```bash
# Copy build to backend static folder
cp -r frontend/dist/* /var/www/html/
```

---

## 🔍 Post-Deployment Verification

### 1. Health Checks
- [ ] Backend health endpoint responds: `GET /health`
- [ ] Frontend loads correctly
- [ ] API documentation accessible: `/docs`
- [ ] All pages load without errors

### 2. Functionality Tests
- [ ] Single prediction works
- [ ] Batch prediction works
- [ ] Waste analysis works
- [ ] Building analysis works
- [ ] CSV upload works
- [ ] All frontend pages accessible

### 3. Performance Tests
- [ ] API response time <100ms
- [ ] Frontend loads in <3 seconds
- [ ] Database queries are fast
- [ ] No memory leaks

### 4. Security Tests
- [ ] HTTPS is enabled
- [ ] Authentication works (if implemented)
- [ ] Rate limiting works (if implemented)
- [ ] CORS is properly configured
- [ ] No sensitive data exposed

---

## 📊 Monitoring Setup

### 1. Application Monitoring
```bash
# Install monitoring tools
pip install prometheus-client
pip install sentry-sdk
```

### 2. Log Management
```bash
# Set up logging
# - Use CloudWatch (AWS)
# - Use Stackdriver (GCP)
# - Use Application Insights (Azure)
# - Use Papertrail/Loggly
```

### 3. Uptime Monitoring
- [ ] Set up UptimeRobot or Pingdom
- [ ] Configure alerts for downtime
- [ ] Monitor API response times
- [ ] Track error rates

### 4. Performance Monitoring
- [ ] Set up APM (Application Performance Monitoring)
- [ ] Monitor database performance
- [ ] Track API endpoint latency
- [ ] Monitor memory and CPU usage

---

## 🔧 Configuration Checklist

### Backend Configuration
- [ ] Update `app.py` with production settings
- [ ] Set `debug=False` in production
- [ ] Configure proper CORS origins
- [ ] Set up database connection pooling
- [ ] Configure logging level

### Frontend Configuration
- [ ] Update API URL in `constants.tsx`
- [ ] Enable production mode
- [ ] Optimize bundle size
- [ ] Enable caching
- [ ] Configure CDN (if using)

### Database Configuration
- [ ] Backup database before deployment
- [ ] Set up automated backups
- [ ] Configure connection limits
- [ ] Enable query optimization
- [ ] Set up replication (if needed)

---

## 🚨 Rollback Plan

### If Deployment Fails

1. **Immediate Actions**
   ```bash
   # Stop new deployment
   # Revert to previous version
   git checkout <previous-commit>
   
   # Restart services
   systemctl restart energy-api
   ```

2. **Database Rollback**
   ```bash
   # Restore from backup
   sqlite3 appliances_consolidated.db < backup.sql
   ```

3. **Frontend Rollback**
   ```bash
   # Deploy previous build
   cd frontend
   git checkout <previous-commit>
   npm run build
   ```

---

## 📝 Post-Deployment Tasks

### Immediate (Within 24 Hours)
- [ ] Monitor error logs
- [ ] Check performance metrics
- [ ] Verify all features work
- [ ] Test from different locations
- [ ] Collect user feedback

### Short-term (Within 1 Week)
- [ ] Review monitoring dashboards
- [ ] Optimize slow queries
- [ ] Fix any reported bugs
- [ ] Update documentation if needed
- [ ] Plan next iteration

### Long-term (Ongoing)
- [ ] Regular security updates
- [ ] Performance optimization
- [ ] Feature enhancements
- [ ] User feedback implementation
- [ ] Scaling as needed

---

## 🎯 Success Criteria

Your deployment is successful when:

✅ All health checks pass  
✅ API response time <100ms  
✅ Frontend loads in <3 seconds  
✅ Zero critical errors in logs  
✅ All features work as expected  
✅ Monitoring is active and alerting  
✅ Backups are configured  
✅ Security measures are in place  

---

## 📞 Emergency Contacts

### Technical Issues
- Backend Developer: [Your contact]
- Frontend Developer: [Your contact]
- DevOps Engineer: [Your contact]

### Service Providers
- Hosting Provider: [Contact/Support URL]
- Database Provider: [Contact/Support URL]
- CDN Provider: [Contact/Support URL]

---

## 📚 Additional Resources

- [README.md](README.md) - Project overview
- [API_REFERENCE.md](API_REFERENCE.md) - API documentation
- [QUICK_DEPLOY.md](QUICK_DEPLOY.md) - Quick deployment guide
- [PROJECT_STATUS.md](PROJECT_STATUS.md) - Current status

---

**Last Updated:** February 7, 2026  
**Version:** 2.0.0  
**Status:** Ready for Deployment ✅
