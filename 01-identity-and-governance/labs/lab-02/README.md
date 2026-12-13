# Lab 02 — Grupos en Microsoft Entra ID y Roles Azure RBAC

> 🧭 **Navegación:** [🏠 Inicio](../../../README.md) · [📘 Módulo 01](../../README.md) · [⬅️ Lab 01](../lab-01/README.md) · [Lab 03 ➡️](../lab-03/README.md)

**Objetivo:** crear un grupo de seguridad en Microsoft Entra ID, asignar un rol **Azure RBAC** (`Reader`) sobre un Resource Group específico y comprobar la herencia y el alcance del permiso.  
**Duración:** 30–40 minutos · **Costo:** Gratis (Entra ID básico + Resource Group vacío).

---

## Paso 1 · Preparar el entorno y Resource Group
```bash
RG="rg-az104-m01-lab02"
LOCATION="eastus"
SUB_ID=$(az account show --query id -o tsv)

az group create -n "$RG" -l "$LOCATION"
```

## Paso 2 · Crear un Grupo de Seguridad en Microsoft Entra ID
```bash
GROUP_NAME="az104-soporte-lab02"
GROUP_MAIL="az104soporte02"

GROUP_ID=$(az ad group create \
  --display-name "$GROUP_NAME" \
  --mail-nickname "$GROUP_MAIL" \
  --query id -o tsv)

echo "Object ID del grupo: $GROUP_ID"
```

## Paso 3 · Asignar el rol `Reader` al grupo sobre el Resource Group
*(Recuerda las 3 preguntas de RBAC: **Quién** = `$GROUP_ID`, **Qué** = `Reader`, **Dónde** = `$RG`).*

```bash
az role assignment create \
  --assignee-object-id "$GROUP_ID" \
  --assignee-principal-type Group \
  --role "Reader" \
  --scope "/subscriptions/$SUB_ID/resourceGroups/$RG"
```

## Paso 4 · Verificar la asignación y comprobar el alcance
```bash
az role assignment list \
  --resource-group "$RG" \
  --output table
```

> ✅ **Resultado esperado:** verás el grupo `az104-soporte-lab02` con el rol `Reader` y `Scope` apuntando exactamente a `/subscriptions/.../resourceGroups/rg-az104-m01-lab02`. Los recursos que crees dentro de `$RG` heredarán este rol automáticamente, pero otros Resource Groups no.

## Paso 5 · Limpieza (obligatoria)
```bash
az group delete -n "$RG" --yes --no-wait
az ad group delete --group "$GROUP_ID"
```

---

## ✅ Autoevaluación rápida
1. Si mueves la asignación `Reader` del Resource Group hacia la **Suscripción**, ¿qué cambia?
   - **Respuesta:** El grupo hereda `Reader` sobre **todos** los Resource Groups y recursos dentro de esa suscripción.
2. ¿Un usuario con `Reader` puede asignar permisos a otro compañero?
   - **Respuesta:** No. Solo `Owner` o `User Access Administrator` pueden gestionar asignaciones RBAC.
