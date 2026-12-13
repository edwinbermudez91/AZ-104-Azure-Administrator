# Lab 03 — Azure Backup con Recovery Services Vault

> 🧭 **Navegación:** [🏠 Inicio](../../../README.md) · [📘 Módulo 05](../../README.md) · [⬅️ Lab 02](../lab-02/README.md) · [Proyecto Integrador ➡️](../../../06-capstone-project/README.md)

**Objetivo:** crear un **Recovery Services Vault**, configurar su redundancia de almacenamiento (`LocallyRedundant` / `GeoRedundant`) y habilitar protección de respaldo sobre una Storage Account / File Share, aprendiendo cómo limpiar correctamente un Vault con **Soft Delete**.  
**Duración:** 30–40 minutos · **Costo:** Centavos (se elimina al terminar).

---

## Paso 1 · Crear Resource Group, Recovery Services Vault y Storage Account
```bash
RG="rg-az104-m05-lab03"
LOCATION="eastus"
VAULT="rsv-az104-lab03"
SA="az104bkp$(openssl rand -hex 5)"

az group create -n "$RG" -l "$LOCATION"
az backup vault create -g "$RG" -n "$VAULT" -l "$LOCATION"
az storage account create -g "$RG" -n "$SA" -l "$LOCATION" --sku Standard_LRS
az storage share-rm create -g "$RG" --storage-account "$SA" --name "datos-criticos" --quota 5
```

## Paso 2 · Configurar la Redundancia del Vault (`LocallyRedundant` para laboratorio)
*(Debe configurarse **antes** de registrar el primer elemento protegido).*

```bash
az backup vault backup-properties set \
  --resource-group "$RG" \
  --name "$VAULT" \
  --backup-storage-redundancy LocallyRedundant

az backup vault backup-properties show -g "$RG" -n "$VAULT" --query "properties.storageModelType" -o tsv
```

## Paso 3 · Habilitar la Protección del File Share con la Política por Defecto
```bash
az backup protection enable-for-azurefileshare \
  --resource-group "$RG" \
  --vault-name "$VAULT" \
  --storage-account "$SA" \
  --azure-file-share "datos-criticos" \
  --policy-name "DefaultPolicy"

az backup item list -g "$RG" -v "$VAULT" -o table
```

> ✅ **Resultado esperado:** el File Share `datos-criticos` aparece protegido dentro del Recovery Services Vault con `DefaultPolicy`.

## Paso 4 · Limpieza (con desactivación de protección para poder borrar el Vault)
```bash
# 1. Deshabilitar protección y eliminar datos del backup (en entorno de pruebas):
az backup protection disable \
  --resource-group "$RG" \
  --vault-name "$VAULT" \
  --container-name "$SA" \
  --item-name "datos-criticos" \
  --backup-management-type AzureStorage \
  --workload-type AzureFileShare \
  --delete-backup-data true --yes

# 2. Si Soft Delete está activo en el Vault, desactivarlo antes de eliminar el grupo en lab:
az backup vault backup-properties set -g "$RG" -n "$VAULT" --soft-delete-feature-state Disable || true
az group delete -n "$RG" --yes --no-wait
```

---

## ✅ Autoevaluación rápida
- **¿Para qué sirve Soft Delete en un Recovery Services Vault?**
  - **Respuesta:** Mantiene los datos de respaldo recuperables durante 14 días adicionales incluso después de que alguien (o un ransomware) intente borrar las copias de seguridad.
