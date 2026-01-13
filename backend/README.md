# Mini CRM Backend

Backend API for Mini CRM system using Node.js, Express, and Google Sheets as database.

## Setup Instructions

### 1. Install Dependencies
```bash
npm install
```

### 2. Google Sheets Setup

1. **Create a Google Cloud Project**
   - Go to [Google Cloud Console](https://console.cloud.google.com/)
   - Create a new project

2. **Enable Google Sheets API**
   - Navigate to "APIs & Services" > "Library"
   - Search for "Google Sheets API"
   - Click "Enable"

3. **Create Service Account**
   - Go to "APIs & Services" > "Credentials"
   - Click "Create Credentials" > "Service Account"
   - Fill in the details and create
   - Click on the created service account
   - Go to "Keys" tab
   - Click "Add Key" > "Create New Key"
   - Choose JSON format
   - Save the downloaded file as `google-credentials.json` in the `config/` folder

4. **Create Google Spreadsheet**
   - Create a new Google Spreadsheet
   - Copy the Spreadsheet ID from the URL (the long string between `/d/` and `/edit`)
   - Share the spreadsheet with your service account email (found in the JSON file)
   - Give "Editor" access

5. **Create Sheets in the Spreadsheet**
   Create the following sheets with these exact headers:

   **Leads Sheet:**
   ```
   id | name | email | phone | company | source | status | assignedTo | createdAt | updatedAt | notes
   ```

   **Contacts Sheet:**
   ```
   id | leadId | name | email | phone | company | position | status | createdAt | updatedAt | notes
   ```

   **Deals Sheet:**
   ```
   id | contactId | leadId | title | value | stage | probability | closeDate | assignedTo | createdAt | updatedAt | notes
   ```

   **Activities Sheet:**
   ```
   id | relatedTo | relatedId | type | subject | description | dueDate | status | assignedTo | createdAt | completedAt
   ```

   **Users Sheet:**
   ```
   id | name | email | password | role | status | createdAt
   ```

   **Config Sheet:**
   ```
   key | value
   ```

### 3. Environment Variables

Create a `.env` file in the backend directory:

```env
PORT=5000
NODE_ENV=development

GOOGLE_SHEET_ID=your_spreadsheet_id_here
GOOGLE_SERVICE_ACCOUNT_EMAIL=your_service_account_email@project.iam.gserviceaccount.com
GOOGLE_APPLICATION_CREDENTIALS=./config/google-credentials.json

JWT_SECRET=your_super_secret_jwt_key_here
```

### 4. Run the Server

Development mode:
```bash
npm run dev
```

Production mode:
```bash
npm start
```

## API Endpoints

### Auth
- `POST /api/auth/login` - Login
- `POST /api/auth/register` - Register new user

### Leads
- `GET /api/leads` - Get all leads
- `GET /api/leads/:id` - Get single lead
- `POST /api/leads` - Create new lead
- `PUT /api/leads/:id` - Update lead
- `DELETE /api/leads/:id` - Delete lead
- `GET /api/leads/status/:status` - Get leads by status

### Contacts
- `GET /api/contacts` - Get all contacts
- `GET /api/contacts/:id` - Get single contact
- `POST /api/contacts` - Create new contact
- `PUT /api/contacts/:id` - Update contact
- `DELETE /api/contacts/:id` - Delete contact
- `GET /api/contacts/lead/:leadId` - Get contacts by lead

### Deals
- `GET /api/deals` - Get all deals
- `GET /api/deals/:id` - Get single deal
- `POST /api/deals` - Create new deal
- `PUT /api/deals/:id` - Update deal
- `DELETE /api/deals/:id` - Delete deal
- `GET /api/deals/stage/:stage` - Get deals by stage

### Activities
- `GET /api/activities` - Get all activities
- `GET /api/activities/:id` - Get single activity
- `POST /api/activities` - Create new activity
- `PUT /api/activities/:id` - Update activity
- `DELETE /api/activities/:id` - Delete activity
- `GET /api/activities/related/:relatedTo/:relatedId` - Get activities by relation

### Users
- `GET /api/users` - Get all users
- `GET /api/users/:id` - Get single user
- `POST /api/users` - Create new user
- `PUT /api/users/:id` - Update user
- `DELETE /api/users/:id` - Delete user

### Dashboard
- `GET /api/dashboard/stats` - Get dashboard statistics
- `GET /api/dashboard/recent` - Get recent activities

## Testing

Test the API health:
```bash
curl http://localhost:5000/api/health
```

## Notes

- Google Sheets API has rate limits (100 requests per 100 seconds per user)
- For production, consider implementing caching
- JWT authentication is prepared but not fully implemented yet
