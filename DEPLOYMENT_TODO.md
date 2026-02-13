# Railway Deployment Guide

## Important: Project Structure Note

Your project is in a `POS 2` folder. For Railway deployment, you have two options:

**Option A**: Rename the folder before pushing to GitHub (Recommended)
- Rename `POS 2` to something like `pos-system` or just `pos`

**Option B**: Deploy from subdirectory
- Keep the folder name and configure Railway to deploy from `backend` subdirectory

## Pre-deployment Checklist
- [ ] Ensure code is pushed to GitHub
- [ ] Verify all files are committed (venv/, node_modules/ should be ignored)
- [ ] Rename project folder (if desired)

## Railway Deployment Steps
- [ ] 1. Create Railway account at railway.app
- [ ] 2. Connect GitHub repository
- [ ] 3. Create new Railway project
- [ ] 4. Add PostgreSQL database (New → Database → PostgreSQL)
- [ ] 5. Configure environment variables:
  - `SECRET_KEY`: Generate a new secret key
  - `DEBUG`: False
- [ ] 6. Deploy the application
- [ ] 7. Run migrations (see below)
- [ ] 8. Create superuser (see below)
- [ ] 9. Verify deployment

## Running Migrations on Railway

After deployment, run migrations using Railway CLI:

```
bash
# Install Railway CLI
npm install -g @railway/cli

# Login
railway login

# Link to project
railway link

# Run migrations
railway run python manage.py migrate

# Create superuser
railway run python manage.py createsuperuser
```

## Alternative: Using Railway Dashboard

1. Go to your Railway project
2. Click on the deployed service
3. Click "Run Command"
4. Run: `python manage.py migrate`
5. Run: `python manage.py createsuperuser`

## Post-deployment
- [ ] Test the application at your Railway URL
- [ ] Update CORS settings for production (change CORS_ALLOW_ALL_ORIGINS to specific domains)
- [ ] Bookmark your deployment URL
