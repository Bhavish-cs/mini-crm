# Google Sheets Database Structure

## Spreadsheet Setup

Create a new Google Spreadsheet named "Mini CRM Database" with 6 sheets (tabs):

---

## Sheet 1: Leads

| Column | Type | Description | Example |
|--------|------|-------------|---------|
| id | Text | Auto-generated ID | LEAD_001 |
| name | Text | Lead's full name | John Smith |
| email | Email | Email address | john@example.com |
| phone | Text | Phone number | +1-555-0123 |
| company | Text | Company name | Acme Corp |
| source | Text | Lead source | Website, Referral, Cold Call, Social Media |
| status | Text | Lead status | New, Contacted, Qualified, Lost |
| assignedTo | Text | Assigned user | USER_001 |
| createdAt | Date | Creation timestamp | 2026-01-13T10:30:00.000Z |
| updatedAt | Date | Last update timestamp | 2026-01-13T15:45:00.000Z |
| notes | Text | Additional notes | Follow up next week |

**Headers (Row 1):**
```
id | name | email | phone | company | source | status | assignedTo | createdAt | updatedAt | notes
```

---

## Sheet 2: Contacts

| Column | Type | Description | Example |
|--------|------|-------------|---------|
| id | Text | Auto-generated ID | CONTACT_001 |
| leadId | Text | Reference to Leads | LEAD_001 |
| name | Text | Contact's full name | Jane Doe |
| email | Email | Email address | jane@example.com |
| phone | Text | Phone number | +1-555-0124 |
| company | Text | Company name | Acme Corp |
| position | Text | Job title | Marketing Manager |
| status | Text | Contact status | Active, Inactive |
| createdAt | Date | Creation timestamp | 2026-01-13T10:30:00.000Z |
| updatedAt | Date | Last update timestamp | 2026-01-13T15:45:00.000Z |
| notes | Text | Additional notes | Decision maker |

**Headers (Row 1):**
```
id | leadId | name | email | phone | company | position | status | createdAt | updatedAt | notes
```

---

## Sheet 3: Deals

| Column | Type | Description | Example |
|--------|------|-------------|---------|
| id | Text | Auto-generated ID | DEAL_001 |
| contactId | Text | Reference to Contacts | CONTACT_001 |
| leadId | Text | Reference to Leads | LEAD_001 |
| title | Text | Deal title | Q1 Software License |
| value | Number | Deal value in USD | 50000 |
| stage | Text | Deal stage | Prospecting, Qualification, Proposal, Negotiation, Closed Won, Closed Lost |
| probability | Number | Win probability (0-100) | 75 |
| closeDate | Date | Expected close date | 2026-03-31 |
| assignedTo | Text | Assigned user | USER_001 |
| createdAt | Date | Creation timestamp | 2026-01-13T10:30:00.000Z |
| updatedAt | Date | Last update timestamp | 2026-01-13T15:45:00.000Z |
| notes | Text | Additional notes | Needs approval from CFO |

**Headers (Row 1):**
```
id | contactId | leadId | title | value | stage | probability | closeDate | assignedTo | createdAt | updatedAt | notes
```

---

## Sheet 4: Activities

| Column | Type | Description | Example |
|--------|------|-------------|---------|
| id | Text | Auto-generated ID | ACTIVITY_001 |
| relatedTo | Text | Related entity type | Lead, Contact, Deal |
| relatedId | Text | Related entity ID | LEAD_001 |
| type | Text | Activity type | Call, Email, Meeting, Follow-up, Task |
| subject | Text | Activity subject | Follow-up call |
| description | Text | Detailed description | Discuss pricing options |
| dueDate | Date | Due date | 2026-01-20 |
| status | Text | Activity status | Pending, Completed, Cancelled |
| assignedTo | Text | Assigned user | USER_001 |
| createdAt | Date | Creation timestamp | 2026-01-13T10:30:00.000Z |
| completedAt | Date | Completion timestamp | 2026-01-13T14:00:00.000Z |

**Headers (Row 1):**
```
id | relatedTo | relatedId | type | subject | description | dueDate | status | assignedTo | createdAt | completedAt
```

---

## Sheet 5: Users

| Column | Type | Description | Example |
|--------|------|-------------|---------|
| id | Text | Auto-generated ID | USER_001 |
| name | Text | User's full name | Admin User |
| email | Email | Email address | admin@example.com |
| password | Text | Hashed password | $2b$10$... |
| role | Text | User role | Admin, Agent |
| status | Text | User status | Active, Inactive |
| createdAt | Date | Creation timestamp | 2026-01-13T10:30:00.000Z |

**Headers (Row 1):**
```
id | name | email | password | role | status | createdAt
```

**⚠️ Note:** Passwords are automatically hashed by the backend using bcrypt.

---

## Sheet 6: Config

| Column | Type | Description | Example |
|--------|------|-------------|---------|
| key | Text | Configuration key | leadCounter |
| value | Number | Configuration value | 1 |

**Headers (Row 1):**
```
key | value
```

**Purpose:** This sheet tracks auto-increment counters for ID generation.

**Initial Data (Add these rows):**
```
leadCounter      | 1
contactCounter   | 1
dealCounter      | 1
activityCounter  | 1
userCounter      | 1
```

---

## Data Relationships

```
Leads (1) ────── (Many) Contacts
  │                        │
  │                        │
  └────────┬───────────────┘
           │
           ▼
        Deals (Many)
           │
           ▼
     Activities (Many)
```

- A Lead can have multiple Contacts
- A Lead can have multiple Deals
- A Contact can have multiple Deals
- Activities can be related to Leads, Contacts, or Deals

---

## Sample Data

### Sample Lead (Row 2 in Leads sheet):
```
LEAD_001 | John Smith | john@example.com | +1-555-0123 | Acme Corp | Website | New | | 2026-01-13T10:00:00.000Z | 2026-01-13T10:00:00.000Z | Interested in enterprise plan
```

### Sample Contact (Row 2 in Contacts sheet):
```
CONTACT_001 | LEAD_001 | Jane Doe | jane@acme.com | +1-555-0124 | Acme Corp | Marketing Manager | Active | 2026-01-13T11:00:00.000Z | 2026-01-13T11:00:00.000Z | Decision maker
```

### Sample Deal (Row 2 in Deals sheet):
```
DEAL_001 | CONTACT_001 | LEAD_001 | Q1 Software License | 50000 | Qualification | 50 | 2026-03-31 | | 2026-01-13T12:00:00.000Z | 2026-01-13T12:00:00.000Z | Needs approval
```

### Sample Activity (Row 2 in Activities sheet):
```
ACTIVITY_001 | Lead | LEAD_001 | Call | Follow-up call | Discuss pricing and features | 2026-01-20 | Pending | | 2026-01-13T13:00:00.000Z |
```

---

## Important Notes

1. **Always keep Row 1 as headers** - Don't delete or modify column names
2. **Don't manually edit IDs** - They're auto-generated by the system
3. **Timestamps are ISO format** - YYYY-MM-DDTHH:mm:ss.sssZ
4. **Status values are case-sensitive** - Use exact values as specified
5. **Empty cells are okay** - Leave optional fields blank
6. **Don't delete the Config sheet** - It's required for ID generation
7. **Never delete rows** - Use the API to delete records safely

---

## Testing Your Setup

After creating all sheets, test the setup:

1. Make sure all 6 sheets exist with correct names
2. Verify headers are in Row 1 for each sheet
3. Add initial Config data (5 counter rows)
4. Share spreadsheet with service account email
5. Test the health endpoint: `http://localhost:5000/api/health`
6. Try registering a user through the frontend

If everything is set up correctly, the backend will be able to read and write data to your Google Sheets database! 🎉
