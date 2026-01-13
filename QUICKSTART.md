# 🚀 Quick Start Guide

## Before You Start

Make sure you have completed the Google Sheets setup from the main README.md file!

## Setup Checklist

- [ ] Google Cloud Project created
- [ ] Google Sheets API enabled
- [ ] Service Account created
- [ ] `google-credentials.json` downloaded and placed in `backend/config/`
- [ ] Google Spreadsheet created with 6 sheets
- [ ] Spreadsheet shared with service account email
- [ ] `backend/.env` configured with your Spreadsheet ID
- [ ] Dependencies installed (`npm install` in both directories)

## Running the Application

### Option 1: Automatic (Windows)
Double-click `start.bat` file

### Option 2: Automatic (Mac/Linux)
```bash
chmod +x start.sh
./start.sh
```

### Option 3: Manual

**Terminal 1 - Backend:**
```bash
cd backend
npm run dev
```

**Terminal 2 - Frontend:**
```bash
cd frontend
npm start
```

## First Time Usage

1. Open http://localhost:3000
2. Click "Sign Up" to create your account
3. Login with your credentials
4. Start adding leads!

## Test the Backend API

```bash
# Health check
curl http://localhost:5000/api/health

# Should return: {"status":"OK","message":"Mini CRM API is running"}
```

## Common Issues

**"Cannot connect to backend"**
- Make sure backend is running on port 5000
- Check backend terminal for errors

**"Google Sheets authentication failed"**
- Verify `google-credentials.json` is in `backend/config/`
- Check if spreadsheet is shared with service account
- Verify GOOGLE_SHEET_ID in `.env`

**"Port already in use"**
- Change PORT in `backend/.env`
- Update REACT_APP_API_URL in `frontend/.env`

## What's Working

✅ Authentication (Login/Register)
✅ Dashboard with statistics
✅ Leads Management (Full CRUD)
✅ Google Sheets integration
✅ Auto ID generation
✅ Responsive UI

## What's Next

You can extend this by implementing:
- Contacts page
- Deals page with Kanban board
- Activities page
- Users management (Admin only)
- Charts and analytics

Happy coding! 🎉
