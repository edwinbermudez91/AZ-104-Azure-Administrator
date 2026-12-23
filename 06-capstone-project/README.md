<img src="../assets/titulos/mod-06-header.svg" width="100%" alt="Módulo 06 · Proyecto Integrador AZ-104" />


> 🧭 **Navegación:** [🏠 Inicio](../README.md) · [⬅️ 05 · Monitorización](../05-monitoring-and-backup/README.md) · [07 · Simulacros ➡️](../07-practice-exams/README.md)

Este proyecto integra los **5 dominios del examen AZ-104** en una arquitectura real de dos capas con acceso privado a almacenamiento, monitoreo y respaldo.

> [!WARNING]
> Usa una **suscripción de pruebas**, crea una alerta de presupuesto y ejecuta `az group delete` al finalizar para evitar costos.

---

## 🏗️ Arquitectura objetivo

```mermaid
flowchart LR
    U["Usuario Internet"] --> LB["Public Load Balancer"]
    subgraph VNet["VNet az104-vnet (10.10.0.0/16)"]
        subgraph Web["snet-web (10.10.1.0/24) + NSG"]
            VM1["vm-web-1"]
            VM2["vm-web-2"]
        end
        subgraph Data["snet-data (10.10.2.0/24)"]
            PE["Private Endpoint"]
        end
    end
    LB --> VM1 & VM2
    VM1 & VM2 --> PE --> ST["Storage Account (LRS)"]
    VM1 & VM2 --> LAW["Log Analytics + Azure Monitor"]
    VM1 & VM2 --> RSV["Recovery Services Vault (Backup)"]
```

---

## ✅ Fases paso a paso

### 1. Variables y grupo de recursos (`01 · Identidad y Gobernanza`)
```bash
export RG="rg-az104-capstone"
export LOC="eastus"
export VNET="vnet-az104-capstone"

az group create -n "$RG" -l "$LOC"
```
- Opcional: aplica una etiqueta `env=lab` y revisa permisos RBAC con `az role assignment list -g "$RG" -o table`.

### 2. Red virtual, subredes y NSG (`04 · Redes Virtuales`)
```bash
az network vnet create \
  -g "$RG" -n "$VNET" -l "$LOC" \
  --address-prefix 10.10.0.0/16 \
  --subnet-name snet-web --subnet-prefix 10.10.1.0/24

az network vnet subnet create \
  -g "$RG" --vnet-name "$VNET" -n snet-data \
  --address-prefix 10.10.2.0/24 \
  --disable-private-endpoint-network-policies true

az network nsg create -g "$RG" -n nsg-web -l "$LOC"
az network nsg rule create -g "$RG" --nsg-name nsg-web -n allow-http \
  --priority 100 --direction Inbound --access Allow --protocol Tcp \
  --destination-port-ranges 80
```

### 3. Almacenamiento y Private Endpoint (`02 · Storage`)
```bash
export SA="staz104cap$RANDOM"
az storage account create -g "$RG" -n "$SA" -l "$LOC" \
  --sku Standard_LRS --kind StorageV2 --min-tls-version TLS1_2

SA_ID=$(az storage account show -g "$RG" -n "$SA" --query id -o tsv)

az network private-endpoint create \
  -g "$RG" -n pe-storage -l "$LOC" \
  --vnet-name "$VNET" --subnet snet-data \
  --private-connection-resource-id "$SA_ID" \
  --group-id blob --connection-name conn-blob
```

### 4. Cómputo y Load Balancer (`03 · Cómputo`)
- Crea una **IP pública estándar** y un **Load Balancer** estándar con `backend-pool`, sonda TCP en puerto `80` y regla de balanceo.
- Despliega **2 VMs Linux** (`vm-web-1` y `vm-web-2`) en `snet-web` asociadas al `backend-pool` y al `nsg-web` (usa `--generate-ssh-keys` o clave pública propia; evita contraseñas débiles).
- Instala Nginx en ambas VMs mediante `cloud-init` o *Custom Script Extension*.

### 5. Monitorización y respaldo (`05 · Monitor & Backup`)
```bash
export LAW="law-az104-capstone"
az monitor log-analytics workspace create -g "$RG" -n "$LAW" -l "$LOC"

export RSV="rsv-az104-capstone"
az backup vault create -g "$RG" -n "$RSV" -l "$LOC"
```
- Configura el envío de **Activity Log** y métricas de las VMs al workspace de Log Analytics.
- Habilita **Azure Backup** sobre al menos una VM y verifica el estado de protección.

---

## 🧪 Validación y criterios de éxito

- [ ] La IP pública del Load Balancer responde HTTP `200` y alterna entre `vm-web-1` y `vm-web-2`.
- [ ] El tráfico no autorizado está bloqueado por `nsg-web`.
- [ ] La cuenta de almacenamiento es accesible mediante `pe-storage` (Private Endpoint).
- [ ] Aparecen registros en Log Analytics (`AzureActivity` / métricas).
- [ ] Al menos una VM está protegida en `rsv-az104-capstone`.

---

## 🧹 Limpieza (obligatoria)

> Si activaste Backup, elimina primero las protecciones/elementos del Recovery Services Vault antes de borrar el grupo de recursos.

```bash
az group delete -n "$RG" --yes --no-wait
```

---

⬅️ [05 · Monitorización](../05-monitoring-and-backup/README.md) · 🏠 [Inicio](../README.md) · [07 · Simulacros ➡️](../07-practice-exams/README.md)
