# Lab 02 — Blob Storage, RBAC de Datos (Entra ID) y SAS Temporal

> 🧭 **Navegación:** [🏠 Inicio](../../../README.md) · [📘 Módulo 02](../../README.md) · [⬅️ Lab 01](../lab-01/README.md) · [Lab 03 ➡️](../lab-03/README.md)

**Objetivo:** crear un contenedor privado en Blob Storage, subir un archivo, generar un enlace **SAS** de solo lectura con expiración y asignar el rol de datos **`Storage Blob Data Contributor`** para operar usando tu identidad de Microsoft Entra ID (sin llaves compartidas).  
**Duración:** 30–40 minutos · **Costo:** Centavos (se elimina al terminar).

---

## Paso 1 · Crear Resource Group y Storage Account
```bash
RG="rg-az104-m02-lab02"
LOCATION="eastus"
SA="az104blob$(openssl rand -hex 5)"

az group create -n "$RG" -l "$LOCATION"
az storage account create -g "$RG" -n "$SA" -l "$LOCATION" \
  --sku Standard_LRS --kind StorageV2 --allow-blob-public-access false
```

## Paso 2 · Asignar el rol de datos `Storage Blob Data Contributor` a tu usuario
```bash
USER_ID=$(az ad signed-in-user show --query id -o tsv)
SA_ID=$(az storage account show -g "$RG" -n "$SA" --query id -o tsv)

az role assignment create \
  --assignee-object-id "$USER_ID" \
  --assignee-principal-type User \
  --role "Storage Blob Data Contributor" \
  --scope "$SA_ID"
```
*(Espera ~60 segundos a que se propague el permiso RBAC de datos).*

## Paso 3 · Crear un contenedor y subir un archivo usando Entra ID (`--auth-mode login`)
```bash
echo "Archivo de prueba AZ-104" > /tmp/nota-az104.txt

az storage container create --account-name "$SA" --name "documentos" --auth-mode login
az storage blob upload --account-name "$SA" --container-name "documentos" \
  --file /tmp/nota-az104.txt --name "nota-az104.txt" --auth-mode login
az storage blob list --account-name "$SA" --container-name "documentos" --auth-mode login -o table
```

## Paso 4 · Generar un token SAS de solo lectura válido por 1 hora
```bash
EXPIRY=$(date -u -v+1H '+%Y-%m-%dT%H:%MZ' 2>/dev/null || date -u -d '+1 hour' '+%Y-%m-%dT%H:%MZ')

SAS_TOKEN=$(az storage blob generate-sas \
  --account-name "$SA" --container-name "documentos" --name "nota-az104.txt" \
  --permissions r --expiry "$EXPIRY" --https-only --auth-mode login --as-user -o tsv)

curl -sS "https://${SA}.blob.core.windows.net/documentos/nota-az104.txt?${SAS_TOKEN}"
```

> ✅ **Resultado esperado:** `curl` imprime `Archivo de prueba AZ-104` usando únicamente el enlace temporal SAS, aunque el acceso público anónimo esté deshabilitado.

## Paso 5 · Limpieza
```bash
rm -f /tmp/nota-az104.txt
az group delete -n "$RG" --yes --no-wait
```

---

## ✅ Autoevaluación rápida
- **¿Por qué `--auth-mode login` falla si solo tienes el rol `Contributor` sobre la Storage Account?**
  - **Respuesta:** `Contributor` solo gestiona la cuenta (plano de administración); para leer o subir blobs con Entra ID necesitas un rol del **plano de datos** (`Storage Blob Data Reader` o `Contributor`).
