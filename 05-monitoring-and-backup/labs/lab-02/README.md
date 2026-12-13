# Lab 02 — Action Group, Regla de Alerta y Consulta KQL

> 🧭 **Navegación:** [🏠 Inicio](../../../README.md) · [📘 Módulo 05](../../README.md) · [⬅️ Lab 01](../lab-01/README.md) · [Lab 03 ➡️](../lab-03/README.md)

**Objetivo:** crear un **Action Group** reutilizable con notificación por correo, asociarlo a una **Metric Alert Rule** sobre una Storage Account (ej. disponibilidad o transacciones) y practicar una consulta **KQL** en Log Analytics.  
**Duración:** 30–40 minutos · **Costo:** Centavos (se elimina al terminar).

---

## Paso 1 · Crear Resource Group, Storage Account y Log Analytics Workspace
```bash
RG="rg-az104-m05-lab02"
LOCATION="eastus"
SA="az104mon$(openssl rand -hex 5)"
LAW="law-az104-m05-lab02"

az group create -n "$RG" -l "$LOCATION"
az storage account create -g "$RG" -n "$SA" -l "$LOCATION" --sku Standard_LRS
az monitor log-analytics workspace create -g "$RG" -n "$LAW" -l "$LOCATION"
```

## Paso 2 · Crear un Action Group (Notificación por Correo)
*(Reemplaza `tu-correo@ejemplo.com` por tu correo de pruebas).*

```bash
az monitor action-group create \
  --resource-group "$RG" \
  --name "ag-ops-az104" \
  --short-name "agops" \
  --action email admin "tu-correo@ejemplo.com"
```

## Paso 3 · Crear una Regla de Alerta de Métrica asociada al Action Group
```bash
SA_ID=$(az storage account show -g "$RG" -n "$SA" --query id -o tsv)

az monitor metrics alert create \
  --resource-group "$RG" \
  --name "alerta-disponibilidad-storage" \
  --scopes "$SA_ID" \
  --condition "avg Availability < 99" \
  --window-size 5m \
  --evaluation-frequency 1m \
  --severity 2 \
  --action "ag-ops-az104" \
  --description "Avisa si la disponibilidad de la Storage Account baja de 99%"

az monitor metrics alert list -g "$RG" -o table
```

## Paso 4 · Ejecutar una consulta KQL en Log Analytics
```bash
LAW_ID=$(az monitor log-analytics workspace show -g "$RG" -n "$LAW" --query customerId -o tsv)

az monitor log-analytics query \
  --workspace "$LAW_ID" \
  --analytics-query "Usage | summarize TotalMB=sum(Quantity) by DataType | take 10" \
  -o table
```

## Paso 5 · Limpieza
```bash
az group delete -n "$RG" --yes --no-wait
```

---

## ✅ Autoevaluación rápida
- **¿Un mismo Action Group puede reutilizarse en varias reglas de alerta?**
  - **Respuesta:** Sí. Las reglas de alerta definen **cuándo** avisar y el Action Group define **a quién y por qué canal** notificar.
