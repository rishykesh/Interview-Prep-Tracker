# MongoDB Setup - Quick Guide

## Option 1: MongoDB Atlas (Recommended - Free Cloud Database)

1. Go to: https://www.mongodb.com/cloud/atlas/register
2. Sign up for free account
3. Create a free cluster (M0 - Free tier)
4. Click "Connect" → "Connect your application"
5. Copy the connection string (looks like: `mongodb+srv://username:password@cluster.mongodb.net/`)
6. Replace `<password>` with your database password
7. Add database name at the end: `/interview-prep-tracker`
8. Update `backend/.env` file with your connection string

Example:
```
MONGO_URI=mongodb+srv://username:yourpassword@cluster.mongodb.net/interview-prep-tracker
PORT=5000
```

## Option 2: Local MongoDB

If you have MongoDB installed locally, update `backend/.env`:
```
MONGO_URI=mongodb://localhost:27017/interview-prep-tracker
PORT=5000
```

Then restart the backend server.



