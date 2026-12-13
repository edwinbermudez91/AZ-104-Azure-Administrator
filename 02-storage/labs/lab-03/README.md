# Lab 03 — Azure Files, Soft Delete y Regla de Ciclo de Vida (Lifecycle)

> 🧭 **Navegación:** [🏠 Inicio](../../../README.md) · [📘 Módulo 02](../../README.md) · [⬅️ Lab 02](../lab-02/README.md) · [Módulo 03 ➡️](../../../03-compute/README.md)

**Objetivo:** crear un recurso compartido **Azure Files (SMB)**, activar **Soft Delete** de 7 días para proteger blobs contra borrados accidentales y configurar una regla automática de **Lifecycle Management** (*Hot → Cool → Delete*).  
**Duración:** 30–40 minutos · **Costo:** Centavos (se elimina al terminar).

---

## Paso 1 · Crear Resource Group y Storage Account
```bash
RG="rg-az104-m02-lab03"
LOCATION="eastus"
SA="az104file$(openssl rand -hex 5)"

az group create -n "$RG" -l "$LOCATION"
az storage account create -g "$RG" -n "$SA" -l "$LOCATION" --sku Standard_LRS --kind StorageV2
```

## Paso 2 · Crear un File Share en Azure Files (SMB)
```bash
az storage share-rm create \
  --resource-group "$RG" \
  --storage-account "$SA" \
  --name "compartido-equipo" \
  --quota 10

az storage share-rm list -g "$RG" --storage-account "$SA" -o table
```

## Paso 3 · Activar Soft Delete de 7 días en Blob Storage
```bash
az storage account blob-service-properties update \
  --resource-group "$RG" \
  --account-name "$SA" \
  --enable-delete-retention true \
  --delete-retention-days 7
```

## Paso 4 · Aplicar una Política de Ciclo de Vida (`Hot → Cool → Delete`)
Crea el archivo temporal `/tmp/lifecycle.json` para mover blobs a `Cool` tras 30 días sin modificación y eliminarlos a los 180 días:

```bash
cat <<'EOF' > /tmp/lifecycle.json
{
  "rules": [
    {
      "enabled": true,
      "name": "mover-a-cool-y-limpiar",
      "type": "Lifecycle",
      "definition": {
        "actions": {
          "baseBlob": {
            "tierToCool": { "daysAfterModificationGreaterThan": 30 },
            "delete": { "daysAfterModificationGreaterThan": 180 }
          }
        },
        "filters": {
          "blobTypes": ["blockBlob"]
        }
      }
    }
  ]
}
EOF

az storage account management-policy create \
  --resource-group "$RG" \
  --account-name "$SA" \
  --policy @/tmp/lifecycle.json
```

## Paso 5 · Limpieza
```bash
rm -f /tmp/lifecycle.json
az group delete -n "$RG" --yes --no-wait
```

---

## ✅ Autoevaluación rápida
- **¿Cuándo conviene usar Azure Files en lugar de Blob Storage?**
  - **Respuesta:** Cuando múltiples máquinas virtuales o usuarios necesitan montar una **carpeta compartida tradicional por red (SMB/NFS)** con estructura de directorios y bloqueo de archivos.
