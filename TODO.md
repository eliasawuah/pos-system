# POS System - Online Deployment Plan

## Hosting Choice: Railway (Free Tier)
- Both Django backend + PostgreSQL can be deployed together
- Frontend will be served through Django (simpler setup)

## Tasks to Complete

### 1. Update Django Settings for Production
- [ ] Set DEBUG = False
- [ ] Configure ALLOWED_HOSTS (Railway provides a domain)
- [ ] Add WhiteNoise for static file serving
- [ ] Configure database for Railway's PostgreSQL

### 2. Update requirements.txt
- [ ] Add all required packages (gunicorn, whitenoise, etc.)

### 3. Create Railway Configuration Files
- [ ] Create Procfile for Railway startup
- [ ] Create runtime.txt for Python version

### 4. Prepare for Deployment
- [ ] Ensure static files are configured
- [ ] Document deployment steps

## Deployment Steps (After Configuration)
1. Create Railway account at railway.app
2. Connect GitHub repository
3. Create PostgreSQL service
4. Deploy automatically
