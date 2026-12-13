# Lab 03 — Azure Policy y Etiquetas (Tags) Obligatorias

> 🧭 **Navegación:** [🏠 Inicio](../../../README.md) · [📘 Módulo 01](../../README.md) · [⬅️ Lab 02](../lab-02/README.md) · [Módulo 02 ➡️](../../../02-storage/README.md)

**Objetivo:** aplicar una **Azure Policy** integrada (`Require a tag on resources`) sobre un Resource Group para bloquear la creación de recursos sin la etiqueta `Ambiente`, probar el rechazo (`Deny`) y luego crear un recurso cumpliendo la regla.  
**Duración:** 30–40 minutos · **Costo:** Mínimo/Cero (Storage Account eliminada al final).

---

## Paso 1 · Crear el Resource Group de laboratorio
```bash
RG="rg-az104-m01-lab03"
LOCATION="eastus"
SUB_ID=$(az account show --query id -o tsv)

az group create -n "$RG" -l "$LOCATION"
```

## Paso 2 · Buscar la definición oficial de Azure Policy (`Require a tag on resources`)
```bash
POLICY_ID=$(az policy definition list \
  --query "[?displayName=='Require a tag on resources'].id | [0]" -o tsv)

echo "Policy ID: $POLICY_ID"
```

## Paso 3 · Asignar la Policy al Resource Group exigiendo el tag `Ambiente`
```bash
az policy assignment create \
  --name "require-ambiente-tag" \
  --display-name "Exigir etiqueta Ambiente" \
  --scope "/subscriptions/$SUB_ID/resourceGroups/$RG" \
  --policy "$POLICY_ID" \
  --params '{"tagName": {"value": "Ambiente"}}'
```

*(Nota: las asignaciones de Policy pueden tardar entre **1 y 3 minutos** en propagarse en Azure).*

## Paso 4 · Probar el bloqueo (`Deny`) vs creación válida
```bash
SA_FAIL="az104fail$(openssl rand -hex 4)"
SA_OK="az104ok$(openssl rand -hex 4)"

# 1. Intento SIN etiqueta (debe fallar con RequestDisallowedByPolicy):
az storage account create -g "$RG" -n "$SA_FAIL" -l "$LOCATION" --sku Standard_LRS || true

# 2. Intento CON etiqueta Ambiente=Pruebas (debe tener éxito):
az storage account create -g "$RG" -n "$SA_OK" -l "$LOCATION" --sku Standard_LRS --tags Ambiente=Pruebas
```

## Paso 5 · Limpieza (obligatoria)
```bash
az policy assignment delete --name "require-ambiente-tag" --scope "/subscriptions/$SUB_ID/resourceGroups/$RG"
az group delete -n "$RG" --yes --no-wait
```

---

## ✅ Autoevaluación rápida
- **¿Por qué falló la creación aunque tu usuario sea `Owner` de la suscripción?**
  - **Respuesta:** Porque **Azure Policy** evalúa las propiedades del recurso antes de crearlo y bloquea el despliegue (`Deny`) sin importar los permisos RBAC del usuario.
