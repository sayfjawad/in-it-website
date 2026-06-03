# IN-IT Website - Deployment Guide

## Prerequisites

- Azure Subscription
- Azure CLI installed
- GitHub repository (optional)
- LinkedIn OAuth credentials

## Deployment Options

### Option 1: Azure Developer CLI (azd)

1. Install azd:
```bash
# macOS
brew install azure-dev

# Windows
winget install azure-dev

# Linux
curl -fsSL https://aka.ms/install-azd.sh | bash
```

2. Login to Azure:
```bash
azd auth login
```

3. Initialize and deploy:
```bash
azd init
azd up
```

### Option 2: Azure CLI with Terraform

1. Login to Azure:
```bash
az login
```

2. Set subscription:
```bash
az account set --subscription "YOUR_SUBSCRIPTION_ID"
```

3. Initialize Terraform:
```bash
cd infrastructure
terraform init
```

4. Review and apply:
```bash
terraform plan -var-file=terraform.tfvars
terraform apply -var-file=terraform.tfvars
```

### Option 3: Manual Azure Deployment

1. Create Resource Group:
```bash
az group create \
  --name in-it-website-rg \
  --location westeurope
```

2. Create PostgreSQL Server:
```bash
az postgres server create \
  --name inipgserver \
  --resource-group in-it-website-rg \
  --location westeurope \
  --admin-user initadmin \
  --admin-password YOUR_PASSWORD \
  --sku B_Gen5_2 \
  --version 11
```

3. Create Application Insights:
```bash
az monitor app-insights component create \
  --app iniasi \
  --resource-group in-it-website-rg \
  --location westeurope \
  --application-type web
```

4. Create App Service Plan:
```bash
az appservice plan create \
  --name initserviceplan \
  --resource-group in-it-website-rg \
  --sku S1 \
  --is-linux
```

5. Configure and deploy web apps:
```bash
# Backend
az webapp create \
  --name in-it-backend \
  --plan initserviceplan \
  --resource-group in-it-website-rg \
  --runtime "NODE|18-lts"

# Frontend
az webapp create \
  --name in-it-frontend \
  --plan initserviceplan \
  --resource-group in-it-website-rg \
  --runtime "NODE|18-lts"
```

## Environment Configuration

### Backend Configuration

```bash
# Set environment variables
az webapp config appsettings set \
  --name in-it-backend \
  --resource-group in-it-website-rg \
  --settings \
    DATABASE_URL="postgresql://..." \
    LINKEDIN_CLIENT_ID="..." \
    LINKEDIN_CLIENT_SECRET="..." \
    JWT_SECRET="..." \
    NODE_ENV="production"
```

### Frontend Configuration

```bash
az webapp config appsettings set \
  --name in-it-frontend \
  --resource-group in-it-website-rg \
  --settings \
    VITE_API_BASE_URL="https://in-it-backend.azurewebsites.net/api"
```

## CI/CD Pipeline

### GitHub Actions Example

```yaml
name: Deploy IN-IT Website

on:
  push:
    branches: [main]

env:
  AZURE_WEBAPP_NAME: in-it-backend
  NODE_VERSION: '18'

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      
      - name: Setup Node.js
        uses: actions/setup-node@v3
        with:
          node-version: ${{ env.NODE_VERSION }}
      
      - name: Install dependencies
        run: cd backend && npm ci
      
      - name: Build
        run: cd backend && npm run build
      
      - name: Upload artifact
        uses: actions/upload-artifact@v3
        with:
          name: backend-artifact
          path: backend/

  deploy:
    needs: build
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      
      - name: Download artifact
        uses: actions/download-artifact@v3
        with:
          name: backend-artifact
          path: backend
      
      - name: Azure Login
        uses: azure/login@v1
        with:
          creds: ${{ secrets.AZURE_CREDENTIALS }}
      
      - name: Deploy to Azure Web App
        uses: azure/webapps-deploy@v2
        with:
          app-name: ${{ env.AZURE_WEBAPP_NAME }}
          package: backend
```

## Post-Deployment Steps

1. Run database migrations:
```bash
npx knex migrate:latest --env production
```

2. Configure custom domain (optional):
```bash
# Add custom domain to Azure App Service
az webapp config hostname add \
  --webapp-name in-it-backend \
  --resource-group in-it-website-rg \
  --hostname yourdomain.com
```

3. Setup SSL:
```bash
az webapp config ssl bind \
  --certificate-thumbprint THUMBPRINT \
  --name in-it-backend \
  --resource-group in-it-website-rg \
  --ssl-type SNI
```

4. Configure Application Insights:
   - View metrics in Azure Portal
   - Set up alerts
   - Configure live metrics

## Monitoring

### View Logs
```bash
# Stream logs
az webapp log tail \
  --name in-it-backend \
  --resource-group in-it-website-rg

# Download logs
az webapp log download \
  --name in-it-backend \
  --resource-group in-it-website-rg \
  --log-file log.zip
```

### Application Insights
- Dashboard: https://portal.azure.com/
- Navigate to your Application Insights resource
- Use KQL queries for detailed analysis

## Cost Management

- Monitor usage in Azure Cost Management
- Set up budget alerts
- Review reserved instances for cost savings

## Troubleshooting

### Common Issues

1. **Database connection failed**
   - Check PostgreSQL server is running
   - Verify connection string
   - Check firewall settings

2. **OAuth callback error**
   - Verify redirect URL in LinkedIn app
   - Check backend URL is accessible
   - Ensure SSL is configured

3. **App won't start**
   - Check environment variables
   - Review application logs
   - Verify dependencies are installed
