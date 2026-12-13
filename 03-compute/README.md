# 03 · Cómputo en Azure (20–25 % del examen AZ-104)

> 🧭 **Navegación:** [🏠 Inicio](../README.md) · [⬅️ 02 · Almacenamiento](../02-storage/README.md) · [🧪 Lab 01](labs/lab-01/README.md) · [✅ Quiz 01](quizzes/quiz-01.md) · [🗓️ Mapas Días 15–20](mapas.md) · [04 · Redes Virtuales ➡️](../04-virtual-networking/README.md)

---

## 🎯 ¿Qué aprenderás en este módulo?

Aquí aprenderás dónde y cómo se ejecuta tu código en Azure, desde máquinas virtuales tradicionales hasta aplicaciones web administradas y contenedores sin administrar servidores:

> 💡 **¿Cuál elegir? (Regla rápida para principiantes):**
> - **Virtual Machines (IaaS):** control total del sistema operativo (Linux/Windows). Tú parcheas y administras el SO.
> - **App Service (PaaS):** subes tu código web/API y Microsoft administra el servidor, escalado y certificados.
> - **Container Instances (ACI) / Container Apps:** ejecutas contenedores Docker directamente sin administrar un clúster Kubernetes completo.

---

## 📖 Explicación Detallada Paso a Paso (Para Principiantes)

### Paso 1 · Anatomía de una Virtual Machine (VM)
Cuando creas una VM en Azure, en realidad se crean varios recursos conectados:
1. **VM (Cómputo):** tamaño (`Standard_B1s`, `Standard_D2s_v3`) que define vCPU y RAM.
2. **Managed Disks:** disco de sistema operativo (OS Disk) y discos de datos opcionales.
3. **NIC (Network Interface Card):** conecta la VM a una subred de tu VNet y puede tener una IP pública.
4. **NSG (Network Security Group):** firewall que filtra puertos entrantes/salientes (SSH `:22`, RDP `:3389`, HTTP `:80`).

```bash
# Crear una VM Ubuntu ligera de laboratorio con usuario y SSH automático
az vm create \
  --resource-group "rg-az104-lab-03" \
  --name "vm-demo-01" \
  --image "Ubuntu2204" \
  --size "Standard_B1s" \
  --admin-username "azureuser" \
  --generate-ssh-keys
```

### Paso 2 · Alta Disponibilidad: Availability Sets vs Availability Zones
Para que tu aplicación no se caiga si falla un servidor físico o un edificio entero:
- **Availability Set (Conjunto de disponibilidad):** reparte tus VMs dentro del mismo datacenter en **Fault Domains** (racks/energía distintos) y **Update Domains** (grupos de reinicio por mantenimiento). SLA ~`99.95%`.
- **Availability Zones (Zonas de disponibilidad):** reparte tus VMs en **edificios físicos separados** dentro de la misma región (Zonas 1, 2 y 3, con energía y red independientes). SLA **`99.99%`**.
- **VMSS (Virtual Machine Scale Sets):** crea y escala automáticamente de 2 a N VMs idénticas según carga de CPU o horario.

### Paso 3 · Infraestructura como Código: Plantillas ARM y Bicep
En lugar de hacer 50 clics en el Portal cada vez, defines tus recursos en un archivo declarativo:
- **ARM Template:** formato JSON nativo de Azure (más verboso).
- **Bicep:** lenguaje moderno, limpio y legible que compila a ARM JSON (`az bicep build`).

```bash
# Validar y desplegar una plantilla Bicep
az deployment group what-if --resource-group "rg-az104-lab-03" --template-file main.bicep
az deployment group create --resource-group "rg-az104-lab-03" --template-file main.bicep
```

### Paso 4 · Azure App Service y Deployment Slots
**App Service** ejecuta aplicaciones web/API sin administrar el SO. Su tamaño y costo dependen del **App Service Plan** (ej. *Free/Basic* vs *Standard/Premium*):
- **Scale Up (Vertical):** subir a un plan con más CPU/RAM (cambia la serie).
- **Scale Out (Horizontal):** aumentar el número de instancias (ej. de 1 a 3 copias en paralelo, requiere plan *Basic* o superior).
- **Deployment Slots (Ranuras, desde *Standard*):** despliegas la versión nueva en un slot `staging`, la pruebas y haces **Swap** instantáneo con `production` sin caída. Si falla, haces *Swap* de vuelta en segundos.

### Paso 5 · Contenedores en Azure (`ACR` y `ACI` / `Container Apps`)
- **ACR (Azure Container Registry):** tu registro privado de imágenes Docker (`miempresa.azurecr.io`).
- **ACI (Azure Container Instances):** levanta un contenedor puntual en segundos (ideal para tareas cortas o pruebas).
- **Azure Container Apps / AKS:** para microservicios con escalado basado en eventos o Kubernetes completo.

---

## ⚠️ Errores Típicos de Principiante
1. **Confundir `Stopped` vs `Stopped (Deallocated)`:** si apagas una VM dentro de Windows/Linux (`shutdown`), Azure **sigue cobrando el cómputo**. Debes detenerla desde Portal/CLI (`az vm deallocate`) para dejar de pagar CPU/RAM (solo pagas el disco).
2. **Olvidar el tamaño de disco/red al redimensionar o mover:** no puedes poner una VM dentro de un Availability Set después de haberla creado; debe elegirse al crearla.
3. **Intentar usar Deployment Slots en plan `Free` o `Basic`:** los slots requieren **Standard (`S1`) o superior**.

---

## 🧪 Práctica y Recursos del Módulo
- 🛠️ **Laboratorios guiados (3 prácticas paso a paso):**
  1. [Lab 01 — Plantillas Bicep (`what-if` y despliegue)](labs/lab-01/README.md) ([`main.bicep`](labs/lab-01/main.bicep))
  2. [Lab 02 — Virtual Machine Linux, Disco y `Stopped vs Deallocated`](labs/lab-02/README.md)
  3. [Lab 03 — Azure App Service, Escalado y Deployment Slots](labs/lab-03/README.md)
- ✅ **Autoevaluación:** [Quiz 01 — Cómputo](quizzes/quiz-01.md)
- 🗓️ **Tarjetas de 28 días:** [Mapas de teoría (Días 15 a 20)](mapas.md) · [Calendario completo](../00-getting-started/mapas-mentales.md#calendario)
- 💻 **Comandos rápidos:** [Cheat Sheet Azure CLI](../08-cheat-sheets/azure-cli.md)
- 📚 **Microsoft Learn:** [Documentación de Virtual Machines](https://learn.microsoft.com/es-es/azure/virtual-machines/overview) · [Azure Bicep](https://learn.microsoft.com/es-es/azure/azure-resource-manager/bicep/overview) · [App Service](https://learn.microsoft.com/es-es/azure/app-service/overview)

---

## 🧠 Mapa Mental del Módulo 03

```mermaid
mindmap
  root((03 · Cómputo en Azure))
    Virtual Machines IaaS
      Componentes · VM + Disco + NIC + NSG
      Stopped vs Deallocated
      Custom Script y Cloud-init
    Disponibilidad y Escalado
      Availability Sets · Fault y Update Domains
      Availability Zones · 99.99% SLA
      VMSS · Autoescalado de instancias
    IaC · ARM y Bicep
      Bicep · Compilar y Desplegar
      what-if antes de aplicar cambios
    PaaS y Contenedores
      App Service Plan · Scale Up vs Scale Out
      Deployment Slots · Swap sin caídas
      ACR Registro Privado y ACI Contenedores
```

---

## 🎧 Estudio Interactivo con NotebookLM (`notellm`)

1. Abre [**NotebookLM**](https://notebooklm.google.com/) y agrega `03-compute/README.md` y `03-compute/mapas.md`.
2. Haz clic en **Mapa mental** para repasar visualmente cuándo usar VM, VMSS, App Service o ACI.
3. Pega este prompt en NotebookLM:

```text
Actúa como mentor de AZ-104. Con mis fuentes del Módulo 03 (Cómputo):
1. Explícame de forma sencilla la diferencia entre Availability Sets, Availability Zones y VMSS, y entre Scale Up vs Scale Out en App Service.
2. Dame 4 mini-casos de examen (ej. Deployment Slots, Stopped vs Deallocated, Bicep what-if) y corrige mis respuestas paso a paso.
```

---

<div align="center">

[⬅️ 02 · Almacenamiento](../02-storage/README.md) · [🏠 Inicio](../README.md) · [04 · Redes Virtuales ➡️](../04-virtual-networking/README.md)

</div>
