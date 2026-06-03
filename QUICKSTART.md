# IN-IT Website - Quickstart Guide

## Overview
This guide will help you quickly set up and run the IN-IT Community Website locally.

## Prerequisites
- Node.js 18 or higher
- PostgreSQL 11 or higher
- npm or yarn
- LinkedIn Developer Account (for OAuth setup)

## Installation Steps

### 1. Setup Backend

```bash
cd backend
npm install
cp .env.example .env
```

Edit `.env` file:
- Set `DATABASE_URL` to your PostgreSQL connection string
- Set `LINKEDIN_CLIENT_ID` and `LINKEDIN_CLIENT_SECRET`
- Set `JWT_SECRET` to a secure random string

Run migrations:
```bash
npx knex migrate:latest
```

Start the backend:
```bash
npm run dev
```

Backend will run on http://localhost:3000

### 2. Setup Frontend

```bash
cd ../frontend
npm install
```

Update `vite.config.ts` if your backend runs on a different port.

Start the frontend:
```bash
npm run dev
```

Frontend will run on http://localhost:5173

## LinkedIn OAuth Setup

1. Visit https://developer.linkedin.com/
2. Create a new application
3. Add redirect URL: `http://localhost:3000/api/auth/linkedin/callback`
4. Copy credentials to backend `.env` file

## Testing

1. Open http://localhost:5173 in your browser
2. Click "Sign in with LinkedIn"
3. After authentication, you'll be redirected to the dashboard

## Database Schema

```mermaid
graph LR
    A[Users] --> B[Friend Nominations]
    A --> C[Friend Users]
    A --> D[Activities]
    A --> E[Content]
    A --> F[Moderation Logs]
```

## Troubleshooting

### Database Connection Error
- Verify PostgreSQL is running
- Check DATABASE_URL in .env file
- Ensure user has proper permissions

### OAuth Error
- Verify LinkedIn app redirect URLs match
- Check LINKEDIN_CLIENT_ID and LINKEDIN_CLIENT_SECRET
- Ensure callback URL is accessible

## Next Steps

- Configure email notifications
- Set up production deployment
- Customize content and styles
- Add additional features as needed
