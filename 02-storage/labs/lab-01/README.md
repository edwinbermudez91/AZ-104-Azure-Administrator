# Lab 01 — Storage Account

> 🧭 **Navegación:** [🏠 Inicio](../../../README.md) · [↩️ Módulo 02](../../README.md) · [Lab 02 ➡️](../lab-02/README.md)
Objetivo: practicar Storage Account y verificar el resultado. Duración: 30–45 minutos. Requiere Azure CLI y permisos sobre un grupo de pruebas. Puede generar cargos.

## Preparación
Ejecuta desde este directorio. Usa un grupo nuevo y exclusivo; si ya existe, cambia el nombre.
```bash
RG=rg-az104-lab-02
LOCATION=eastus
az group create -n "$RG" -l "$LOCATION"
```
## Implementación y validación
```bash
SA="az104$(openssl rand -hex 6)"
az storage account create -g "$RG" -n "$SA" -l "$LOCATION" --sku Standard_LRS --kind StorageV2 --allow-blob-public-access false --min-tls-version TLS1_2
az storage account show -g "$RG" -n "$SA" --query "{sku:sku.name,publicBlob:allowBlobPublicAccess}"
```
Comprueba que la salida corresponde al recurso creado. Si falla, revisa suscripción, permisos, políticas y disponibilidad regional. En Azure Portal localiza el grupo y revisa los recursos.
## Limpieza
Confirma que el grupo contiene únicamente recursos de esta práctica.
```bash
az group delete -n "$RG" --yes
```
## Autoevaluación
¿Qué redundancia protege frente a pérdida de una zona?

Respuesta: ZRS, dentro de una región compatible.
