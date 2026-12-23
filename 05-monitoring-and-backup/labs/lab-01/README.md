# Lab 01 — Log Analytics

> 🧭 **Navegación:** [🏠 Inicio](../../../README.md) · [↩️ Módulo 05](../../README.md) · [Lab 02 ➡️](../lab-02/README.md)
Objetivo: practicar Log Analytics y verificar el resultado. Duración: 30–45 minutos. Requiere Azure CLI y permisos sobre un grupo de pruebas. Puede generar cargos.

## Preparación
Ejecuta desde este directorio. Usa un grupo nuevo y exclusivo; si ya existe, cambia el nombre.
```bash
RG=rg-az104-lab-05
LOCATION=eastus
az group create -n "$RG" -l "$LOCATION"
```
## Implementación y validación
```bash
az monitor log-analytics workspace create -g "$RG" -n law-az104-lab -l "$LOCATION"
az monitor log-analytics workspace show -g "$RG" -n law-az104-lab --query customerId -o tsv
az monitor activity-log list --resource-group "$RG" --max-events 10 -o table
```
Comprueba que la salida corresponde al recurso creado. Si falla, revisa suscripción, permisos, políticas y disponibilidad regional. En Azure Portal localiza el grupo y revisa los recursos.
## Limpieza
Confirma que el grupo contiene únicamente recursos de esta práctica.
```bash
az group delete -n "$RG" --yes
```
## Autoevaluación
¿Qué registro muestra quién eliminó un recurso?

Respuesta: Azure Activity Log, para operaciones del plano de administración.
