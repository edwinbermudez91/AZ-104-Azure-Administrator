# Lab 02 — Virtual Machine Linux, Disco de Datos y `Stopped vs Deallocated`

> 🧭 **Navegación:** [🏠 Inicio](../../../README.md) · [📘 Módulo 03](../../README.md) · [⬅️ Lab 01](../lab-01/README.md) · [Lab 03 ➡️](../lab-03/README.md)

**Objetivo:** desplegar una máquina virtual Ubuntu de laboratorio (`Standard_B1s`), adjuntarle un disco de datos gestionado (`Managed Disk`) y comprobar la diferencia crítica de costos entre `az vm stop` y `az vm deallocate`.  
**Duración:** 30–45 minutos · **Costo:** Bajo (VM `B1s` por minutos; **borra el Resource Group al terminar**).

---

## Paso 1 · Crear Resource Group y Virtual Machine Ubuntu
```bash
RG="rg-az104-m03-lab02"
LOCATION="eastus"
VM="vm-az104-lab02"

az group create -n "$RG" -l "$LOCATION"
az vm create \
  --resource-group "$RG" \
  --name "$VM" \
  --image "Ubuntu2204" \
  --size "Standard_B1s" \
  --admin-username "azureuser" \
  --generate-ssh-keys
```

## Paso 2 · Adjuntar un Disco de Datos Gestionado (`16 GiB`)
```bash
az vm disk attach \
  --resource-group "$RG" \
  --vm-name "$VM" \
  --name "disk-datos-01" \
  --size-gb 16 \
  --sku Standard_LRS \
  --new

az vm show -g "$RG" -n "$VM" --query "storageProfile.dataDisks[].{name:name,sizeGb:diskSizeGb,lun:lun}" -o table
```

## Paso 3 · Comprobar `Stopped` vs `Stopped (Deallocated)`
```bash
# 1. Ver estado actual (debe ser "VM running")
az vm get-instance-view -g "$RG" -n "$VM" --query "instanceView.statuses[1].displayStatus" -o tsv

# 2. Detener SIN desasignar (sigue cobrando cómputo):
az vm stop -g "$RG" -n "$VM"
az vm get-instance-view -g "$RG" -n "$VM" --query "instanceView.statuses[1].displayStatus" -o tsv

# 3. Desasignar correctamente (deja de cobrar CPU/RAM):
az vm deallocate -g "$RG" -n "$VM"
az vm get-instance-view -g "$RG" -n "$VM" --query "instanceView.statuses[1].displayStatus" -o tsv
```

> ✅ **Resultado esperado:** primero verás `VM stopped` y después `VM deallocated`. En producción y en tus labs, usa siempre `deallocate` cuando apagues una VM para no pagar cómputo ocioso.

## Paso 4 · Limpieza (obligatoria)
```bash
az group delete -n "$RG" --yes --no-wait
```

---

## ✅ Autoevaluación rápida
- **¿Puedes meter una VM ya creada dentro de un Availability Set?**
  - **Respuesta:** No directamente; el Availability Set debe configurarse en el momento de crear la VM (o recreando la VM desde sus discos).
