# Lab 02 — VNet Peering y Reglas NSG por Prioridad

> 🧭 **Navegación:** [🏠 Inicio](../../../README.md) · [📘 Módulo 04](../../README.md) · [⬅️ Lab 01](../lab-01/README.md) · [Lab 03 ➡️](../lab-03/README.md)

**Objetivo:** crear dos redes virtuales con rangos IP sin solapamiento (`vnet-hub` y `vnet-spoke`), unirlas con **VNet Peering bidireccional** y configurar reglas en un **NSG** comprobando cómo gana la prioridad más baja.  
**Duración:** 30–40 minutos · **Costo:** Gratis (redes virtuales y peering sin tráfico).

---

## Paso 1 · Crear dos VNets con rangos CIDR separados
```bash
RG="rg-az104-m04-lab02"
LOCATION="eastus"

az group create -n "$RG" -l "$LOCATION"
az network vnet create -g "$RG" -n "vnet-hub" --address-prefixes "10.10.0.0/16" --subnet-name "snet-hub" --subnet-prefixes "10.10.1.0/24"
az network vnet create -g "$RG" -n "vnet-spoke" --address-prefixes "10.20.0.0/16" --subnet-name "snet-app" --subnet-prefixes "10.20.1.0/24"
```

## Paso 2 · Crear el VNet Peering en ambos sentidos (Hub ↔ Spoke)
*(El peering debe configurarse desde ambas VNets para quedar en estado **`Connected`**).*

```bash
az network vnet peering create -g "$RG" --name "hub-to-spoke" \
  --vnet-name "vnet-hub" --remote-vnet "vnet-spoke" --allow-vnet-access

az network vnet peering create -g "$RG" --name "spoke-to-hub" \
  --vnet-name "vnet-spoke" --remote-vnet "vnet-hub" --allow-vnet-access

az network vnet peering list -g "$RG" --vnet-name "vnet-hub" -o table
```

## Paso 3 · Crear un NSG con reglas por prioridad (`100` vs `200`)
```bash
az network nsg create -g "$RG" -n "nsg-app"

# Prioridad 100: permitir HTTPS (443) desde la red hub (10.10.0.0/16)
az network nsg rule create -g "$RG" --nsg-name "nsg-app" -n "Allow-Hub-HTTPS" \
  --priority 100 --direction Inbound --access Allow --protocol Tcp \
  --source-address-prefixes "10.10.0.0/16" --destination-port-ranges 443

# Prioridad 200: denegar SSH (22) desde cualquier origen
az network nsg rule create -g "$RG" --nsg-name "nsg-app" -n "Deny-All-SSH" \
  --priority 200 --direction Inbound --access Deny --protocol Tcp \
  --source-address-prefixes "*" --destination-port-ranges 22

az network vnet subnet update -g "$RG" --vnet-name "vnet-spoke" -n "snet-app" --network-security-group "nsg-app"
az network nsg rule list -g "$RG" --nsg-name "nsg-app" -o table
```

> ✅ **Resultado esperado:** el peering aparece en estado `Connected` y el NSG muestra las reglas ordenadas por prioridad (el número más bajo se evalúa primero).

## Paso 4 · Limpieza
```bash
az group delete -n "$RG" --yes --no-wait
```

---

## ✅ Autoevaluación rápida
- **Si conectas `vnet-hub ↔ vnet-spoke1` y `vnet-hub ↔ vnet-spoke2`, ¿`spoke1` puede hablar con `spoke2` automáticamente?**
  - **Respuesta:** No. El VNet Peering **no es transitivo**; necesitas un firewall/NVA con tabla de rutas (UDR) o VPN Gateway en `vnet-hub`.
