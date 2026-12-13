# Lab 03 — Private DNS Zone y Tabla de Rutas (UDR)

> 🧭 **Navegación:** [🏠 Inicio](../../../README.md) · [📘 Módulo 04](../../README.md) · [⬅️ Lab 02](../lab-02/README.md) · [Módulo 05 ➡️](../../../05-monitoring-and-backup/README.md)

**Objetivo:** crear una **Azure Private DNS Zone** vinculada a una VNet para resolver nombres internos sin servidores DNS propios, y configurar una **Route Table (UDR)** asociada a una subred para dirigir el tráfico saliente (`0.0.0.0/0`) hacia un dispositivo virtual (`VirtualAppliance`).  
**Duración:** 30–40 minutos · **Costo:** Centavos (se elimina al terminar).

---

## Paso 1 · Crear Resource Group y VNet con dos subredes
```bash
RG="rg-az104-m04-lab03"
LOCATION="eastus"

az group create -n "$RG" -l "$LOCATION"
az network vnet create -g "$RG" -n "vnet-dns-lab" --address-prefixes "10.30.0.0/16" \
  --subnet-name "snet-app" --subnet-prefixes "10.30.1.0/24"
```

## Paso 2 · Crear la Private DNS Zone y vincularla a la VNet
```bash
az network private-dns zone create -g "$RG" -n "interno.az104.local"

az network private-dns link vnet create -g "$RG" \
  --zone-name "interno.az104.local" \
  --name "link-vnet-dns-lab" \
  --virtual-network "vnet-dns-lab" \
  --registration-enabled true

az network private-dns record-set a add-record -g "$RG" \
  --zone-name "interno.az104.local" \
  --record-set-name "db" \
  --ipv4-address "10.30.1.50"
```

## Paso 3 · Crear una Tabla de Rutas (UDR) y asociarla a `snet-app`
```bash
az network route-table create -g "$RG" -n "rt-firewall" -l "$LOCATION"

az network route-table route create -g "$RG" --route-table-name "rt-firewall" \
  -n "Ruta-Por-Defecto-NVA" \
  --address-prefix "0.0.0.0/0" \
  --next-hop-type VirtualAppliance \
  --next-hop-ip-address "10.30.2.4"

az network vnet subnet update -g "$RG" --vnet-name "vnet-dns-lab" -n "snet-app" --route-table "rt-firewall"
az network route-table route list -g "$RG" --route-table-name "rt-firewall" -o table
```

> ✅ **Resultado esperado:** la zona `interno.az104.local` resuelve `db.interno.az104.local` → `10.30.1.50` dentro de la VNet vinculada, y `snet-app` tiene asociada la tabla `rt-firewall`.

## Paso 4 · Limpieza
```bash
az group delete -n "$RG" --yes --no-wait
```

---

## ✅ Autoevaluación rápida
- **Si una subred tiene una ruta `0.0.0.0/0` y otra `10.50.0.0/16`, ¿cuál se elige para un paquete hacia `10.50.1.10`?**
  - **Respuesta:** `10.50.0.0/16`, porque en enrutamiento siempre gana el **prefijo más específico (más largo)**.
