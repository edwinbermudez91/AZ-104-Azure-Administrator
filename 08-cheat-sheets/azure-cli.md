# Azure CLI
```bash
az account show
az group list -o table
az resource list -g "$RG" -o table
az role assignment list --resource-group "$RG" -o table
az monitor activity-log list --resource-group "$RG"
```
