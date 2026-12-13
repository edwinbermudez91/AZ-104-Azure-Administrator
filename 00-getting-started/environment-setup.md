# Entorno
Instala Azure CLI, Git y opcionalmente Azure PowerShell. Ejecuta los ejemplos en Bash.
```bash
az login
az account list -o table
az account set --subscription '<SUBSCRIPTION_ID>'
az account show -o table
az bicep install
```
Confirma que la suscripción es de pruebas. Necesitas Contributor para recursos y permisos adicionales para asignar roles. Configura alertas de presupuesto; no son límites de gasto. No publiques secretos. Elimina los grupos exclusivos de cada práctica al finalizar.
