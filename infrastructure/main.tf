terraform {
  required_version = >= 1.0
  
  required_providers {
    azurerm = {
      source  = "hashicorp/azurerm"
      version = "~> 3.0"
    }
    random = {
      source  = "hashicorp/random"
      version = "~> 3.0"
    }
  }
}

provider "azurerm" {
  features {}
  subscription_id = var.subscription_id
}

resource "random_pet" "resource_group_name" {
  length    = 2
  prefix    = "init"
  separator = ""
}

resource "azurerm_resource_group" "main" {
  name     = random_pet.resource_group_name.id
  location = var.location
  tags = {
    Environment = var.environment
    Project     = "IN-IT Community Website"
  }
}

resource "azurerm_storage_account" "main" {
  name                     = "initsa${random_pet.resource_group_name.id}"
  resource_group_name      = azurerm_resource_group.main.name
  location                 = azurerm_resource_group.main.location
  account_tier             = "Standard"
  account_replication_type = "LRS"
  tags = {
    Environment = var.environment
    Project     = "IN-IT Community Website"
  }
}

resource "azurerm_postgresql_server" "main" {
  name                = "inipgserver${random_pet.resource_group_name.id}"
  resource_group_name = azurerm_resource_group.main.name
  location            = azurerm_resource_group.main.location
  version             = "11"
  sku_name            = "B_Gen5_2"
  
  storage_mb = 327680
  backup_retention_days = 7
  geo_redundant_backup_enabled = false
  
  administrator_login          = var.db_admin_username
  administrator_login_password = var.db_admin_password
  
  ssl_enforcement_enabled          = true
  ssl_minimal_tls_version_enforced = "TLS1_2"
  
  tags = {
    Environment = var.environment
    Project     = "IN-IT Community Website"
  }
}

resource "azurerm_postgresql_database" "main" {
  name                = "inidbdb"
  resource_group_name = azurerm_resource_group.main.name
  server_name         = azurerm_postgresql_server.main.name
  charset             = "UTF8"
  locale              = "en-US"
}

resource "azurerm_app_service_plan" "main" {
  name                = "initserviceplan${random_pet.resource_group_name.id}"
  resource_group_name = azurerm_resource_group.main.name
  location            = azurerm_resource_group.main.location
  
  sku {
    tier = "Standard"
    size = "S1"
  }
  
  tags = {
    Environment = var.environment
    Project     = "IN-IT Community Website"
  }
}

resource "azurerm_application_insights" "main" {
  name                = "iniasi${random_pet.resource_group_name.id}"
  resource_group_name = azurerm_resource_group.main.name
  location            = azurerm_resource_group.main.location
  workspace_id        = azurerm_log_analytics_workspace.main.id
  application_type    = "web"
  
  tags = {
    Environment = var.environment
    Project     = "IN-IT Community Website"
  }
}

resource "azurerm_log_analytics_workspace" "main" {
  name                = "inilaw${random_pet.resource_group_name.id}"
  resource_group_name = azurerm_resource_group.main.name
  location            = azurerm_resource_group.main.location
  sku                 = "PerGB2018"
  retention_in_days   = 30
  
  tags = {
    Environment = var.environment
    Project     = "IN-IT Community Website"
  }
}

resource "azurerm_application_insights_workbook" "main" {
  name                = "initiwb${random_pet.resource_group_name.id}"
  resource_group_name = azurerm_resource_group.main.name
  location            = azurerm_resource_group.main.location
  application_insights_id = azurerm_application_insights.main.id
  display_name        = "IN-IT Dashboard"
  source              = "User"
  
  template_content = jsonencode({
    version = "Notebook/1.0"
    items = [
      {
        type = 1
        content = {
          json = "# IN-IT Community Website Dashboard\n\nThis dashboard provides an overview of the IN-IT Community website performance and metrics."
        }
        name = "text - 1"
      }
    ]
    version = "1.0"
  })
}
