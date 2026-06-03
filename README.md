# IN-IT Community Website

A private online environment for IN-IT community members and authorized contacts.

## Features

- LinkedIn SSO Authentication
- User Profile Management with public/private visibility
- Friends of IN-IT nomination and approval workflow
- Activity Agenda management
- Content moderation and user management
- Admin Panel

## Technology Stack

### Backend
- Node.js + Express + TypeScript
- PostgreSQL database
- Knex.js for database migrations
- Passport.js for LinkedIn OAuth2
- Winston for logging

### Frontend
- React 18 + TypeScript
- Vite + React Router
- Zustand for state management
- Axios for API calls

### Infrastructure (Azure)
- Azure App Service
- Azure PostgreSQL Database
- Azure Application Insights
- Azure Log Analytics

## Prerequisites

- Node.js 18+
- PostgreSQL 11+
- Azure Subscription
- LinkedIn API credentials

## Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/yourusername/in-it-website.git
cd in-it-website
```

### 2. Setup Backend

```bash
cd backend
npm install

# Copy environment template
cp .env.example .env

# Update .env with your configuration
# - Set DATABASE_URL
# - Set LinkedIn OAuth credentials
# - Set JWT_SECRET
```

### 3. Setup Database

```bash
# Run migrations
npx knex migrate:latest

# Run seeders if you have them
npx knex seed:run
```

### 4. Start Backend

```bash
npm run dev
```

Backend runs on http://localhost:3000

### 5. Setup Frontend

```bash
cd ../frontend
npm install

# Update vite.config.ts if needed
# - Update API proxy target if backend runs on different port
```

### 6. Start Frontend

```bash
npm run dev
```

Frontend runs on http://localhost:5173

## LinkedIn OAuth Setup

1. Go to https://developer.linkedin.com/
2. Create a new application
3. Add the following redirect URLs:
   - Development: `http://localhost:3000/api/auth/linkedin/callback`
   - Production: `https://yourdomain.com/api/auth/linkedin/callback`
4. Copy the Client ID and Secret to your .env file

## Project Structure

```
in-it-website/
├── backend/
│   ├── src/
│   │   ├── routes/
│   │   ├── middleware/
│   │   ├── services/
│   │   ├── db.ts
│   │   └── index.ts
│   ├── migrations/
│   ├── knexfile.js
│   ├── package.json
│   └── .env.example
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── hooks/
│   │   ├── stores/
│   │   ├── lib/
│   │   ├── App.tsx
│   │   └── main.tsx
│   ├── package.json
│   └── vite.config.ts
├── infrastructure/
│   ├── main.tf
│   ├── variables.tf
│   └── outputs.tf
├── azure.yaml
└── azd-config.yaml
```

## Environment Variables

### Backend (.env)

```bash
DATABASE_URL=postgresql://user:password@localhost:5432/in_it_website
PORT=3000
NODE_ENV=development

LINKEDIN_CLIENT_ID=your-linkedin-client-id
LINKEDIN_CLIENT_SECRET=your-linkedin-client-secret
LINKEDIN_CALLBACK_URL=http://localhost:3000/api/auth/linkedin/callback

JWT_SECRET=your-super-secret-jwt-key-change-in-production
JWT_EXPIRES_IN=7d

EMAIL_HOST=smtp.example.com
EMAIL_PORT=587
EMAIL_USER=noreply@example.com
EMAIL_PASSWORD=your-email-password
EMAIL_FROM=noreply@in-it-community.nl
```

### Frontend (vite.config.ts)

```typescript
proxy: {
  '/api': {
    target: 'http://localhost:3000',
    changeOrigin: true,
  },
}
```

## Database Schema

See `knexfile.js` for the complete database schema. Main tables:

- **users**: User accounts with LinkedIn integration
- **friend_nominations**: Friend nomination requests
- **friend_users**: Users who are friends of IN-IT
- **activities**: Community events and activities
- **activity_attendees**: Activity attendance responses
- **content**: User-generated content
- **moderation_logs**: Admin moderation actions

## Deployment to Azure

### Using Azure CLI (azd)

```bash
# Install azd
brew install azure-dev

# Login to Azure
azd auth login

# Initialize project
azd init

# Provision resources
azd up
```

### Using Terraform

```bash
cd infrastructure

# Initialize Terraform
terraform init

# Plan the deployment
terraform plan -var="subscription_id=YOUR_SUBSCRIPTION_ID" -var="db_admin_password=YOUR_PASSWORD"

# Apply the infrastructure
terraform apply -var="subscription_id=YOUR_SUBSCRIPTION_ID" -var="db_admin_password=YOUR_PASSWORD"
```

## Development

### Run Linting

```bash
# Backend
npm run lint

# Frontend
npm run lint
```

### Run Tests

```bash
# Backend
npm test

# Frontend
npm run test
```

## Contributing

1. Create a feature branch
2. Make your changes
3. Run tests and linting
4. Create a pull request

## License

MIT License - See LICENSE file for details
