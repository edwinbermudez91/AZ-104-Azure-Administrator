<img src="../assets/titulos/mod-08-cli-header.svg" width="100%" alt="Módulo 08 · Cheat Sheet de Azure CLI" />


> 🧭 **Navegación:** [🏠 Inicio](../README.md) · [⬅️ 07 · Simulacros](../07-practice-exams/README.md) · [08 · Cheat Sheet KQL ➡️](./kql.md)

Comandos esenciales agrupados por los **5 dominios del examen AZ-104**. Define primero tus variables:

```bash
export RG="rg-az104-lab"
export LOC="eastus"
```

---

## 01 · Identidad, Suscripciones y Gobernanza

```bash
az login
az account show -o table
az account set --subscription "<SUBSCRIPTION_ID>"

az group create -n "$RG" -l "$LOC"
az group list -o table
az resource list -g "$RG" -o table

az role assignment list --resource-group "$RG" -o table
az policy assignment list --resource-group "$RG" -o table
az lock list -g "$RG" -o table
```

## 02 · Almacenamiento (Storage)

```bash
az storage account list -g "$RG" -o table
az storage container list --account-name "<SA_NAME>" --auth-mode login -o table
az storage blob list --account-name "<SA_NAME>" -c "<CONTAINER>" --auth-mode login -o table
az storage account keys list -g "$RG" -n "<SA_NAME>" -o table
```

## 03 · Cómputo (VMs, VMSS, App Service)

```bash
az vm list -g "$RG" -d -o table
az vm start -g "$RG" -n "<VM_NAME>"
az vm deallocate -g "$RG" -n "<VM_NAME>"
az vm list-sizes -l "$LOC" -o table

az vmss list -g "$RG" -o table
az webapp list -g "$RG" -o table
```

## 04 · Redes Virtuales (VNet, NSG, LB, DNS)

```bash
az network vnet list -g "$RG" -o table
az network vnet subnet list -g "$RG" --vnet-name "<VNET>" -o table
az network nsg rule list -g "$RG" --nsg-name "<NSG>" -o table
az network vnet peering list -g "$RG" --vnet-name "<VNET>" -o table
az network lb list -g "$RG" -o table
az network public-ip list -g "$RG" -o table
az network private-endpoint list -g "$RG" -o table
```

## 05 · Monitorización y Respaldo

```bash
az monitor activity-log list -g "$RG" --max-events 20 -o table
az monitor metrics alert list -g "$RG" -o table
az monitor log-analytics workspace list -g "$RG" -o table

az backup vault list -g "$RG" -o table
az backup item list -g "$RG" --vault-name "<RSV>" -o table
```

## 🧹 Limpieza rápida

```bash
az group delete -n "$RG" --yes --no-wait
```

---

⬅️ [07 · Simulacros](../07-practice-exams/README.md) · 🏠 [Inicio](../README.md) · [08 · Cheat Sheet KQL ➡️](./kql.md)
