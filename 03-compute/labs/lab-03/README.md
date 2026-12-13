# Lab 03 — Azure App Service, Escalado y Deployment Slots (Swap)

> 🧭 **Navegación:** [🏠 Inicio](../../../README.md) · [📘 Módulo 03](../../README.md) · [⬅️ Lab 02](../lab-02/README.md) · [Módulo 04 ➡️](../../../04-virtual-networking/README.md)

**Objetivo:** crear un **App Service Plan** nivel `Standard (S1)`, desplegar una aplicación web, crear una ranura **`staging`** y ejecutar un **Swap** con producción sin tiempo de inactividad.  
**Duración:** 30–40 minutos · **Costo:** Bajo (plan `S1` por minutos; **borra el Resource Group al terminar**).

---

## Paso 1 · Crear Resource Group y App Service Plan (`S1`)
*(Los Deployment Slots requieren plan **Standard (`S1`)** o superior).*

```bash
RG="rg-az104-m03-lab03"
LOCATION="eastus"
PLAN="plan-az104-lab03"
APP="app-az104-$(openssl rand -hex 4)"

az group create -n "$RG" -l "$LOCATION"
az appservice plan create -g "$RG" -n "$PLAN" --is-linux --sku S1
```

## Paso 2 · Crear la Web App y configurar un App Setting por entorno
```bash
az webapp create -g "$RG" -p "$PLAN" -n "$APP" --runtime "PYTHON:3.11"
az webapp config appsettings set -g "$RG" -n "$APP" --settings ENTORNOS_DEMO="produccion-v1"
```

## Paso 3 · Crear el Deployment Slot `staging` y configurar su propia variable
```bash
az webapp deployment slot create -g "$RG" -n "$APP" --slot "staging"
az webapp config appsettings set -g "$RG" -n "$APP" --slot "staging" --settings ENTORNOS_DEMO="staging-v2"

az webapp deployment slot list -g "$RG" -n "$APP" -o table
```

## Paso 4 · Ejecutar el Swap (`staging` ⇄ `production`)
```bash
az webapp deployment slot swap -g "$RG" -n "$APP" --slot "staging" --target-slot "production"

# Comprobar qué configuración quedó en producción tras el intercambio:
az webapp config appsettings list -g "$RG" -n "$APP" --query "[?name=='ENTORNOS_DEMO']" -o table
```

> ✅ **Resultado esperado:** los ajustes no marcados como *slot setting* viajan con la aplicación al hacer Swap; si algo falla en producción, un segundo `swap` revierte en segundos.

## Paso 5 · Limpieza (obligatoria)
```bash
az group delete -n "$RG" --yes --no-wait
```

---

## ✅ Autoevaluación rápida
- **¿Qué diferencia hay entre *Scale Up* y *Scale Out* en un App Service Plan?**
  - **Respuesta:** *Scale Up* cambia el tamaño/tier de la máquina (más CPU/RAM, ej. `B1` → `S1`); *Scale Out* aumenta el número de instancias en paralelo (ej. de `1` a `3` instancias).
