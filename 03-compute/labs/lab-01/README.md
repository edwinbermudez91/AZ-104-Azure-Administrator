# Lab 01 — Bicep

> 🧭 **Navegación:** [🏠 Inicio](../../../README.md) · [↩️ Módulo 03](../../README.md) · [Lab 02 ➡️](../lab-02/README.md)
Objetivo: practicar Bicep y verificar el resultado. Duración: 30–45 minutos. Requiere Azure CLI y permisos sobre un grupo de pruebas. Puede generar cargos.

## Preparación
Ejecuta desde este directorio. Usa un grupo nuevo y exclusivo; si ya existe, cambia el nombre.
```bash
RG=rg-az104-lab-03
LOCATION=eastus
az group create -n "$RG" -l "$LOCATION"
```
## Implementación y validación
```bash
az deployment group what-if -g "$RG" -f main.bicep
az deployment group create -g "$RG" -f main.bicep
az deployment group list -g "$RG" -o table
```
Comprueba que la salida corresponde al recurso creado. Si falla, revisa suscripción, permisos, políticas y disponibilidad regional. En Azure Portal localiza el grupo y revisa los recursos.
## Limpieza
Confirma que el grupo contiene únicamente recursos de esta práctica.
```bash
az group delete -n "$RG" --yes
```
## Autoevaluación
¿Qué comando permite previsualizar cambios ARM?

Respuesta: az deployment group what-if.
