variable "subscription_id" {
  description = "Azure Subscription ID"
  type        = string
  default     = ""
}

variable "location" {
  description = "Azure region"
  type        = string
  default     = "westeurope"
}

variable "environment" {
  description = "Deployment environment"
  type        = string
  default     = "development"
}

variable "db_admin_username" {
  description = "Admin username for PostgreSQL database"
  type        = string
  default     = "initadmin"
}

variable "db_admin_password" {
  description = "Admin password for PostgreSQL database (should be stored in Key Vault in production)"
  type        = string
  sensitive   = true
  default     = ""
}

output "resource_group_name" {
  value = azurerm_resource_group.main.name
}

output "storage_account_name" {
  value = azurerm_storage_account.main.name
}

output "postgresql_server_name" {
  value = azurerm_postgresql_server.main.name
}

output "postgresql_server_fqdn" {
  value = azurerm_postgresql_server.main.fqdn
}

output "application_insights_name" {
  value = azurerm_application_insights.main.name
}

output "app_service_plan_id" {
  value = azurerm_app_service_plan.main.id
}
