# Lab 01 — Resource locks

> 🧭 **Navegación:** [🏠 Inicio](../../../README.md) · [↩️ Módulo 01](../../README.md) · [Lab 02 ➡️](../lab-02/README.md)
Objetivo: practicar Resource locks y verificar el resultado. Duración: 30–45 minutos. Requiere Azure CLI y permisos sobre un grupo de pruebas. Puede generar cargos.

## Preparación
Ejecuta desde este directorio. Usa un grupo nuevo y exclusivo; si ya existe, cambia el nombre.
```bash
RG=rg-az104-lab-01
LOCATION=eastus
az group create -n "$RG" -l "$LOCATION"
```
## Implementación y validación
```bash
az lock create --name protect --lock-type CanNotDelete --resource-group "$RG"
az lock list -g "$RG" -o table
az lock delete --name protect --resource-group "$RG"
```
Comprueba que la salida corresponde al recurso creado. Si falla, revisa suscripción, permisos, políticas y disponibilidad regional. En Azure Portal localiza el grupo y revisa los recursos.
## Limpieza
Confirma que el grupo contiene únicamente recursos de esta práctica.
```bash
az group delete -n "$RG" --yes
```
## Autoevaluación
¿Qué impide eliminar un recurso incluso con Contributor?

Respuesta: Un lock CanNotDelete; debe retirarse con permisos adecuados.
