# Deployment Guide

This guide covers deploying the Elixir Education Ecosystem to production environments.

## 🚀 Quick Deployment Checklist

### Prerequisites
- [ ] MongoDB Atlas account (or MongoDB server)
- [ ] Cloudinary account for image uploads
- [ ] Email service (Gmail/SendGrid) for notifications
- [ ] Domain name (optional)

### Backend Deployment (Render/Railway)
- [ ] Environment variables configured
- [ ] Database connection tested
- [ ] Email service configured
- [ ] Build and start commands set

### Frontend Deployment (Vercel/Netlify)
- [ ] API URL configured
- [ ] Build settings configured
- [ ] Redirects for SPA routing
- [ ] Domain connected (optional)

## 📊 Database Setup (MongoDB Atlas)

### 1. Create MongoDB Atlas Account
1. Go to [MongoDB Atlas](https://www.mongodb.com/atlas)
2. Sign up for a free account
3. Create a new project

### 2. Create Database Cluster
1. Click "Build a Database"
2. Choose "Shared" (free tier)
3. Select your preferred region
4. Name your cluster (e.g., "elixir-education")

### 3. Configure Database Access
1. Go to "Database Access"
2. Add a new database user
3. Choose "Password" authentication
4. Set username and password (save these!)
5. Grant "Read and write to any database" permissions

### 4. Configure Network Access
1. Go to "Network Access"
2. Add IP Address
3. For development: Add your current IP
4. For production: Add `0.0.0.0/0` (allow from anywhere)

### 5. Get Connection String
1. Go to "Databases"
2. Click "Connect" on your cluster
3. Choose "Connect your application"
4. Copy the connection string
5. Replace `<password>` with your database user password

Example connection string:
```
mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/elixir_education?retryWrites=true&w=majority
```

## 🖼️ Cloudinary Setup

### 1. Create Cloudinary Account
1. Go to [Cloudinary](https://cloudinary.com/)
2. Sign up for a free account

### 2. Get API Credentials
1. Go to Dashboard
2. Copy your:
   - Cloud Name
   - API Key
   - API Secret

## 📧 Email Service Setup

### Option 1: Gmail (Recommended for development)
1. Enable 2-factor authentication on your Gmail account
2. Generate an App Password:
   - Go to Google Account settings
   - Security → 2-Step Verification → App passwords
   - Generate password for "Mail"
3. Use these credentials:
   - EMAIL_HOST: smtp.gmail.com
   - EMAIL_PORT: 587
   - EMAIL_USER: your-email@gmail.com
   - EMAIL_PASS: your-app-password

### Option 2: SendGrid (Recommended for production)
1. Create SendGrid account
2. Create API key
3. Configure SMTP settings

## 🖥️ Backend Deployment

### Option 1: Render (Recommended)

#### 1. Prepare Repository
1. Push your code to GitHub
2. Ensure `elixir-backend` folder contains all backend code

#### 2. Create Render Service
1. Go to [Render](https://render.com/)
2. Sign up and connect GitHub
3. Click "New +" → "Web Service"
4. Select your repository
5. Configure:
   - **Name**: elixir-backend
   - **Root Directory**: elixir-backend
   - **Environment**: Node
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`

#### 3. Set Environment Variables
Add these environment variables in Render:

```env
NODE_ENV=production
MONGODB_URI=your_mongodb_atlas_connection_string
JWT_SECRET=your_super_secret_jwt_key_change_this
JWT_EXPIRE=7d
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your_email@gmail.com
EMAIL_PASS=your_app_password
EMAIL_FROM=noreply@elixireducation.com
ADMIN_EMAIL=admin@elixireducation.com
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
CLIENT_URL=https://your-frontend-domain.vercel.app
```

#### 4. Deploy
1. Click "Create Web Service"
2. Wait for deployment to complete
3. Note your backend URL (e.g., `https://elixir-backend.onrender.com`)

### Option 2: Railway

#### 1. Create Railway Account
1. Go to [Railway](https://railway.app/)
2. Sign up with GitHub

#### 2. Deploy from GitHub
1. Click "New Project"
2. Select "Deploy from GitHub repo"
3. Choose your repository
4. Select the backend service

#### 3. Configure Environment
1. Go to Variables tab
2. Add all environment variables (same as Render above)

#### 4. Configure Build
1. Go to Settings
2. Set Root Directory: `elixir-backend`
3. Set Build Command: `npm install`
4. Set Start Command: `npm start`

## 🌐 Frontend Deployment

### Option 1: Vercel (Recommended)

#### 1. Prepare Repository
1. Ensure `elixir-frontend` folder contains all frontend code
2. Create `.env.production` file:

```env
VITE_API_URL=https://your-backend-url.onrender.com/api
VITE_APP_NAME=Elixir Education Group
```

#### 2. Deploy to Vercel
1. Go to [Vercel](https://vercel.com/)
2. Sign up with GitHub
3. Click "New Project"
4. Select your repository
5. Configure:
   - **Framework Preset**: Vite
   - **Root Directory**: elixir-frontend
   - **Build Command**: `npm run build`
   - **Output Directory**: dist

#### 3. Set Environment Variables
Add in Vercel dashboard:
```env
VITE_API_URL=https://your-backend-url.onrender.com/api
VITE_APP_NAME=Elixir Education Group
```

#### 4. Configure Redirects
Vercel automatically handles SPA routing, but ensure `public/_redirects` exists.

### Option 2: Netlify

#### 1. Build Settings
1. Go to [Netlify](https://netlify.com/)
2. Sign up and connect GitHub
3. Select repository
4. Configure:
   - **Base directory**: elixir-frontend
   - **Build command**: npm run build
   - **Publish directory**: elixir-frontend/dist

#### 2. Environment Variables
Add in Netlify dashboard:
```env
VITE_API_URL=https://your-backend-url.onrender.com/api
```

## 🔧 Post-Deployment Setup

### 1. Seed Database
After backend deployment, seed the database:

```bash
# If you have access to the server
npm run seed

# Or create admin user manually through API
curl -X POST https://your-backend-url.onrender.com/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Admin User",
    "email": "admin@elixir.com",
    "password": "admin123",
    "role": "super_admin"
  }'
```

### 2. Test the Application
1. Visit your frontend URL
2. Test inquiry form submission
3. Login to admin panel with seeded credentials
4. Verify email notifications work

### 3. Configure Domain (Optional)
1. Purchase domain from registrar
2. Configure DNS:
   - Frontend: Point to Vercel/Netlify
   - Backend: Point to Render/Railway
3. Update CORS settings in backend
4. Update API URL in frontend

## 🔒 Security Checklist

### Backend Security
- [ ] Strong JWT secret (32+ characters)
- [ ] Rate limiting enabled
- [ ] CORS properly configured
- [ ] Environment variables secured
- [ ] Database user has minimal permissions
- [ ] HTTPS enabled (automatic on Render/Railway)

### Frontend Security
- [ ] API URLs use HTTPS
- [ ] No sensitive data in client-side code
- [ ] Content Security Policy configured
- [ ] HTTPS redirect enabled

## 📊 Monitoring & Maintenance

### 1. Application Monitoring
- Monitor server logs in Render/Railway dashboard
- Set up error tracking (Sentry)
- Monitor database performance in MongoDB Atlas

### 2. Backup Strategy
- MongoDB Atlas provides automatic backups
- Export important data regularly
- Keep environment variables backed up securely

### 3. Updates
- Regularly update dependencies
- Monitor security advisories
- Test updates in staging environment first

## 🚨 Troubleshooting

### Common Issues

#### Backend Won't Start
1. Check environment variables are set correctly
2. Verify MongoDB connection string
3. Check server logs for specific errors

#### Frontend Can't Connect to Backend
1. Verify VITE_API_URL is correct
2. Check CORS settings in backend
3. Ensure backend is running and accessible

#### Email Not Sending
1. Verify email credentials
2. Check spam folder
3. Test with a simple email service first

#### Database Connection Issues
1. Check MongoDB Atlas network access
2. Verify connection string format
3. Ensure database user has correct permissions

### Getting Help
- Check application logs first
- Review environment variables
- Test individual components
- Contact support if needed

## 📈 Performance Optimization

### Backend
- Enable compression middleware
- Implement caching where appropriate
- Optimize database queries
- Use CDN for static assets

### Frontend
- Enable Vercel/Netlify optimizations
- Implement lazy loading
- Optimize images
- Use service workers for caching

## 🎯 Production Checklist

Before going live:
- [ ] All environment variables configured
- [ ] Database seeded with initial data
- [ ] Email notifications working
- [ ] Admin panel accessible
- [ ] Inquiry forms working
- [ ] Mobile responsiveness tested
- [ ] Performance optimized
- [ ] Security measures in place
- [ ] Monitoring configured
- [ ] Backup strategy implemented
- [ ] Domain configured (if applicable)
- [ ] SSL certificates active
- [ ] Error handling tested

---

🎉 **Congratulations!** Your Elixir Education Ecosystem is now live and ready to help students achieve their educational goals!