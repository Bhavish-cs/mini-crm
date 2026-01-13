# 🚀 Mini CRM - Full Stack Application

A complete Customer Relationship Management system built with React, Node.js, Express, and Google Sheets as the database.

## 📋 Table of Contents
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Setup Instructions](#setup-instructions)
- [Running the Application](#running-the-application)
- [API Documentation](#api-documentation)
- [Contributing](#contributing)

## ✨ Features

### Core Modules
- **Leads Management** - Track and manage potential customers
- **Contacts Management** - Store contact information
- **Deals Pipeline** - Monitor sales opportunities
- **Activities** - Log calls, meetings, and tasks
- **Dashboard** - View metrics and analytics
- **User Management** - Admin controls

### Key Features
- ✅ Full CRUD operations for all modules
- ✅ Authentication system (Login/Register)
- ✅ Dashboard with real-time statistics
- ✅ Status workflows and filters
- ✅ Auto ID generation
- ✅ Relationship management between entities
- ⏳ Activity logging
- ⏳ Charts and analytics
- ⏳ Role-based access control

## 🛠 Tech Stack

### Frontend
- **React** 18.x - UI framework
- **React Router** - Navigation
- **Axios** - HTTP client
- **Recharts** - Data visualization (ready to use)

### Backend
- **Node.js** - Runtime
- **Express** - Web framework
- **Google Sheets API** - Database
- **Bcrypt** - Password hashing
- **CORS** - Cross-origin support

## 📁 Project Structure

```
mini-crm/
├── backend/
│   ├── config/              # Configuration files
│   │   └── googleSheets.js  # Google Sheets API setup
│   ├── controllers/         # Request handlers
│   │   ├── authController.js
│   │   ├── leadsController.js
│   │   ├── contactsController.js
│   │   ├── dealsController.js
│   │   ├── activitiesController.js
│   │   ├── usersController.js
│   │   └── dashboardController.js
│   ├── routes/              # API routes
│   ├── services/            # Business logic
│   │   └── sheetsService.js # Google Sheets operations
│   ├── middleware/          # Express middleware
│   ├── utils/               # Helper functions
│   ├── .env                 # Environment variables
│   ├── .env.example         # Environment template
│   ├── package.json
│   └── server.js            # Entry point
│
└── frontend/
    ├── public/
    ├── src/
    │   ├── components/      # Reusable components
    │   │   └── common/      # Common UI components
    │   ├── context/         # React Context API
    │   │   └── AuthContext.jsx
    │   ├── pages/           # Page components
    │   │   ├── Login.jsx
    │   │   ├── Dashboard.jsx
    │   │   └── LeadsPage.jsx
    │   ├── services/        # API services
    │   │   └── api.js
    │   ├── utils/           # Helper functions
    │   ├── App.jsx          # Main app component
    │   └── index.js
    ├── .env                 # Environment variables
    ├── package.json
    └── README.md
```

## 🚀 Setup Instructions

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn
- Google Account (for Google Sheets)

### 1. Google Sheets Setup

#### Step 1: Create Google Cloud Project
1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Click "New Project"
3. Name it "Mini CRM" and create

#### Step 2: Enable Google Sheets API
1. In your project, go to "APIs & Services" > "Library"
2. Search for "Google Sheets API"
3. Click "Enable"

#### Step 3: Create Service Account
1. Go to "APIs & Services" > "Credentials"
2. Click "Create Credentials" > "Service Account"
3. Fill in:
   - Service account name: `mini-crm-service`
   - Service account ID: (auto-generated)
   - Click "Create and Continue"
4. Skip the optional steps, click "Done"

#### Step 4: Generate JSON Key
1. Click on the created service account
2. Go to "Keys" tab
3. Click "Add Key" > "Create New Key"
4. Choose "JSON" format
5. Download the file
6. Rename it to `google-credentials.json`
7. Move it to `backend/config/` directory

#### Step 5: Create Google Spreadsheet
1. Create a new [Google Spreadsheet](https://sheets.google.com)
2. Name it "Mini CRM Database"
3. Copy the Spreadsheet ID from the URL:
   ```
   https://docs.google.com/spreadsheets/d/[THIS_IS_THE_ID]/edit
   ```

#### Step 6: Share Spreadsheet with Service Account
1. Open the JSON key file
2. Copy the `client_email` value (looks like: `xxx@xxx.iam.gserviceaccount.com`)
3. In your Google Spreadsheet, click "Share"
4. Paste the service account email
5. Give "Editor" access
6. Uncheck "Notify people"
7. Click "Share"

#### Step 7: Create Sheets (Tabs)

Create 6 sheets in your spreadsheet with these exact names and headers:

**Sheet 1: Leads**
```
id | name | email | phone | company | source | status | assignedTo | createdAt | updatedAt | notes
```

**Sheet 2: Contacts**
```
id | leadId | name | email | phone | company | position | status | createdAt | updatedAt | notes
```

**Sheet 3: Deals**
```
id | contactId | leadId | title | value | stage | probability | closeDate | assignedTo | createdAt | updatedAt | notes
```

**Sheet 4: Activities**
```
id | relatedTo | relatedId | type | subject | description | dueDate | status | assignedTo | createdAt | completedAt
```

**Sheet 5: Users**
```
id | name | email | password | role | status | createdAt
```

**Sheet 6: Config**
```
key | value
```

### 2. Backend Setup

```bash
# Navigate to backend directory
cd backend

# Install dependencies (already done)
npm install

# Create .env file
cp .env.example .env
```

Edit `backend/.env`:
```env
PORT=5000
NODE_ENV=development

# Your Google Spreadsheet ID
GOOGLE_SHEET_ID=your_spreadsheet_id_here

# Service account email from JSON file
GOOGLE_SERVICE_ACCOUNT_EMAIL=your_service_account_email@project.iam.gserviceaccount.com

# Path to your credentials file
GOOGLE_APPLICATION_CREDENTIALS=./config/google-credentials.json

# JWT Secret (any random string)
JWT_SECRET=your_super_secret_jwt_key_here_change_this_in_production
```

### 3. Frontend Setup

```bash
# Navigate to frontend directory
cd ../frontend

# Install dependencies (already done)
npm install

# .env already created with:
REACT_APP_API_URL=http://localhost:5000/api
```

## 🎯 Running the Application

### Start Backend Server
```bash
cd backend
npm run dev
```
Backend will run on: **http://localhost:5000**

### Start Frontend App
```bash
cd frontend
npm start
```
Frontend will run on: **http://localhost:3000**

## 📱 Using the Application

### First Time Setup

1. **Start both servers** (backend and frontend)

2. **Open browser** to `http://localhost:3000`

3. **Register a new account**
   - Click "Sign Up"
   - Enter your name, email, and password
   - You'll be logged in automatically

4. **Explore the Dashboard**
   - View statistics
   - Navigate using the sidebar

5. **Add Your First Lead**
   - Go to "Leads" page
   - Click "+ Add Lead"
   - Fill in the form
   - Submit

### Default Login (if you create manually)
You can add a user directly to the Users sheet:
- Email: `admin@example.com`
- Password: (use bcrypt to hash your password)

## 📡 API Documentation

### Base URL
```
http://localhost:5000/api
```

### Authentication Endpoints

#### Register
```http
POST /api/auth/register
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123"
}
```

#### Login
```http
POST /api/auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "password123"
}
```

### Leads Endpoints

```http
GET    /api/leads              # Get all leads
GET    /api/leads/:id          # Get single lead
POST   /api/leads              # Create new lead
PUT    /api/leads/:id          # Update lead
DELETE /api/leads/:id          # Delete lead
GET    /api/leads/status/:status  # Get leads by status
```

### Contacts Endpoints

```http
GET    /api/contacts           # Get all contacts
GET    /api/contacts/:id       # Get single contact
POST   /api/contacts           # Create new contact
PUT    /api/contacts/:id       # Update contact
DELETE /api/contacts/:id       # Delete contact
GET    /api/contacts/lead/:leadId  # Get contacts by lead
```

### Deals Endpoints

```http
GET    /api/deals              # Get all deals
GET    /api/deals/:id          # Get single deal
POST   /api/deals              # Create new deal
PUT    /api/deals/:id          # Update deal
DELETE /api/deals/:id          # Delete deal
GET    /api/deals/stage/:stage # Get deals by stage
```

### Activities Endpoints

```http
GET    /api/activities         # Get all activities
GET    /api/activities/:id     # Get single activity
POST   /api/activities         # Create new activity
PUT    /api/activities/:id     # Update activity
DELETE /api/activities/:id     # Delete activity
GET    /api/activities/related/:relatedTo/:relatedId  # Get related activities
```

### Dashboard Endpoints

```http
GET    /api/dashboard/stats    # Get dashboard statistics
GET    /api/dashboard/recent   # Get recent activities
```

## 🐛 Troubleshooting

### Backend Issues

**Error: Cannot find module 'googleapis'**
```bash
cd backend
npm install
```

**Error: Google Sheets API authentication failed**
- Check if `google-credentials.json` is in `backend/config/`
- Verify the spreadsheet is shared with the service account email
- Check if GOOGLE_SHEET_ID in `.env` is correct

**Error: Port 5000 already in use**
- Change PORT in `backend/.env` to another port (e.g., 5001)
- Update `REACT_APP_API_URL` in `frontend/.env` accordingly

### Frontend Issues

**Blank page or errors**
- Check if backend is running
- Verify `REACT_APP_API_URL` in `frontend/.env`
- Clear browser cache
- Check browser console for errors

**CORS errors**
- Backend CORS is configured for all origins
- Make sure backend is running on port 5000

## 📝 Next Steps

1. **Implement remaining pages:**
   - Contacts page
   - Deals page (with Kanban board)
   - Activities page
   - Users management page

2. **Add features:**
   - Search and filters
   - Pagination
   - Form validation
   - Toast notifications
   - Loading states
   - Error boundaries

3. **Enhance UI:**
   - Responsive design
   - Dark mode
   - Better animations
   - Charts integration

4. **Improve backend:**
   - JWT authentication
   - Rate limiting
   - Caching
   - Error logging
   - API documentation (Swagger)

## 🤝 Contributing

This is a learning project! Feel free to:
- Add new features
- Improve existing code
- Fix bugs
- Enhance documentation

## 📄 License

MIT License - feel free to use this project for learning and fun!

## 🎉 Congratulations!

You now have a fully functional Mini CRM system! Start adding your leads, contacts, and deals. Happy coding! 🚀
