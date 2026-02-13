# Complete Railway Deployment Guide

This guide will walk you through setting up GitHub, deploying to Railway, and creating an admin account.

---

## Part 1: Setting Up GitHub Repository

### Step 1: Initialize Git (if not already done)
Open your terminal/command prompt in the POS 2 folder:

```
bash
cd "c:\Users\ELIAS\OneDrive\Desktop\POS 2"
```

### Step 2: Check Git Status
```
bash
git status
```

### Step 3: Initialize Git Repository (if needed)
```
bash
git init
```

### Step 4: Add Files to Git
```
bash
git add .
```

### Step 5: Create Initial Commit
```
bash
git commit -m "Initial POS System commit"
```

### Step 6: Create GitHub Repository
1. Go to [github.com](https://github.com)
2. Click the "+" icon in the top right
3. Select "New repository"
4. Name it `pos-system` (or whatever you prefer)
5. Click "Create repository"

### Step 7: Push to GitHub
Copy and run the commands shown on GitHub (they'll look like these):

```
bash
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
git branch -M main
git push -u origin main
```

**Note:** Replace `YOUR_USERNAME` and `YOUR_REPO_NAME` with your actual GitHub username and repository name.

---

## Part 2: Railway Deployment

### Step 1: Create Railway Account
1. Go to [railway.app](https://railway.app)
2. Click "Sign Up" 
3. Choose "Sign in with GitHub"
4. Authorize Railway to access your GitHub account

### Step 2: Create New Railway Project
1. Click "New Project" button
2. Select "Deploy from GitHub repo"
3. Find and select your `pos-system` repository
4. Click "Deploy Now"

### Step 3: Add PostgreSQL Database
1. In your Railway project dashboard, click "New"
2. Select "Database" → "PostgreSQL"
3. Wait for it to provision (green checkmark)
4. The DATABASE_URL will be automatically generated

### Step 4: Configure Environment Variables
1. Go to the "Variables" tab in your Railway project
2. Add these variables:
   - `SECRET_KEY`: Generate a secure key (see below)
   - `DEBUG`: `False`

**How to generate a SECRET_KEY:**
You can generate one using Python:
```
bash
python -c "import secrets; print(secrets.token_urlsafe(50))"
```

Or use this random string as a temporary key:
```
django-insecure-change-this-to-a-random-secret-key-in-production
```

### Step 5: Deploy
1. Click "Deploy" button in the Railway dashboard
2. Wait for the build to complete (can take 2-5 minutes)
3. Once deployed, you'll see a URL like `https://your-app-name.up.railway.app`

---

## Part 3: Running Createsuperuser

### Option A: Using Railway CLI (Recommended)

#### Step 1: Install Railway CLI
```
bash
npm install -g @railway/cli
```

#### Step 2: Login to Railway
```
bash
railway login
```

#### Step 3: Link to Your Project
```
bash
railway link
```
Select your project from the list.

#### Step 4: Run Createsuperuser
```
bash
railway run python manage.py createsuperuser
```

#### Step 5: Enter Admin Details
Follow the prompts:
- Username: (enter your desired username)
- Email address: (enter your email)
- Password: (enter and confirm your password)

### Option B: Using Railway Dashboard

#### Step 1: Go to Your Railway Project
1. Open your project in railway.app
2. Click on your deployed service

#### Step 2: Open Terminal
1. Click "Run Command" button
2. Select "Deploy a new service" or use the existing terminal

#### Step 3: Run Createsuperuser
In the terminal, type:
```
bash
python manage.py createsuperuser
```

#### Step 4: Enter Admin Details
Follow the prompts to create your admin account.

---

## Part 4: Access Your Application

After deployment and creating the superuser:

- **Main App**: `https://your-app-name.up.railway.app`
- **Admin Panel**: `https://your-app-name.up.railway.app/admin/`
- **API**: `https://your-app-name.up.railway.app/api/`

Use the username and password you created with createsuperuser to log into the admin panel.

---

## Troubleshooting

### Build Failures
- Check the "Deploy" logs in Railway dashboard
- Common issues: missing dependencies, syntax errors

### Database Connection Errors
- Make sure PostgreSQL plugin is added
- Check that DATABASE_URL is automatically set

### Static Files Not Loading
- Make sure you've run `python manage.py collectstatic` locally
- The static files are already included in your deployment

### CORS Issues
- If you get CORS errors, the settings already have `CORS_ALLOW_ALL_ORIGINS = True`

---

## Useful Railway Commands

```bash
# View logs
railway logs

# Open app in browser
railway open

# Run any Django command
railway run python manage.py yourcommand

# Check environment variables
railway env
```

---

## Next Steps After Deployment

1. Log into admin panel and create your initial products/categories
2. Test the POS system
3. Consider updating CORS settings for production (change to specific domains)
4. Consider setting up custom domain (Railway supports this)

---

For more help, check Railway's documentation at [docs.railway.app](https://docs.railway.app)
