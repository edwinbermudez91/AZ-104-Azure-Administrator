<img src="../assets/titulos/mod-03-header.svg" width="100%" alt="Módulo 03 · Cómputo en Azure" />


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
Selecciona el mecanismo según el fallo que deba tolerar la aplicación y el tipo de escalado que necesite.
- **Availability Set** distribuye las VM entre dominios de error y de actualización para reducir el impacto de fallos de hardware y reinicios de mantenimiento.
- **Availability Zones** permiten distribuir réplicas entre zonas físicamente separadas dentro de una región. Comprueba la compatibilidad del tamaño de VM y la disponibilidad de los datos.
- **VMSS (Virtual Machine Scale Sets)** administra un grupo de VM. Puedes configurar el escalado por demanda o según una programación.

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
- **Deployment Slots** permiten probar una versión en ensayo antes de intercambiarla con producción en los niveles compatibles. Comprueba qué ajustes se mantienen en cada ranura.

### Paso 5 · Contenedores en Azure (`ACR` y `ACI` / `Container Apps`)
- **ACR (Azure Container Registry):** tu registro privado de imágenes Docker (`miempresa.azurecr.io`).
- **ACI (Azure Container Instances):** levanta un contenedor puntual en segundos (ideal para tareas cortas o pruebas).
- **Azure Container Apps / AKS:** para microservicios con escalado basado en eventos o Kubernetes completo.

---

## ⚠️ Errores Típicos de Principiante
1. **Apagar la VM desde el sistema operativo** puede dejarla en Stopped y con cargos de cómputo. Comprueba el estado Deallocated después de desasignarla. Los discos y otros recursos asociados pueden seguir generando cargos.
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
- **Mapas por presentación** · [M3 · Herramientas y plantillas de Azure](temario.md#m3) · [M8 · Tamaño, acceso y escalado de VM](temario.md#m8) · [M9 · App Service y contenedores](temario.md#m9)
- **Prácticas con PowerShell 7** · [Bastion](../practicas-az/bastion.md) · [Supervisión de VM y web](../practicas-az/monitor.md)
- 💻 **Comandos rápidos:** [Cheat Sheet Azure CLI](../08-cheat-sheets/azure-cli.md)
- 📚 **Microsoft Learn:** [Documentación de Virtual Machines](https://learn.microsoft.com/es-es/azure/virtual-machines/overview) · [Azure Bicep](https://learn.microsoft.com/es-es/azure/azure-resource-manager/bicep/overview) · [App Service](https://learn.microsoft.com/es-es/azure/app-service/overview)

---

## 🧠 Mapa mental del módulo 03

![Mapa mental de Cómputo](../assets/mapas/modulo-03.svg)

[Abrir el mapa a tamaño completo](../assets/mapas/modulo-03.svg) · [Resolver las dos preguntas del módulo](#preguntas-az-104-del-módulo-03) · [Consultar el calendario](../00-getting-started/mapas-mentales.md#calendario)

<!-- repaso:m03 -->
### Cómo se relacionan los componentes

Elige el servicio según el nivel de control que necesita la carga. Una **VM** permite administrar el sistema operativo. **App Service** administra la plataforma web. Los servicios de contenedores ejecutan imágenes y **Azure Container Registry** las almacena. Para implementar la infraestructura de forma repetible, describe los recursos en Bicep o en una plantilla de ARM.

| Necesidad | Servicio | Qué administras |
| --- | --- | --- |
| Controlar el sistema | Virtual Machines | Sistema operativo, discos y aplicaciones |
| Escalar varias VM | VM Scale Sets | Capacidad, distribución y escalado |
| Publicar una API web | App Service | Aplicación, plan y ranuras |
| Ejecutar una tarea | Container Instances | Grupo de contenedores y recursos |
| Reaccionar a eventos | Container Apps | Reglas de escalado y réplicas |

> [!TIP]
> Distingue almacenar la imagen de ejecutarla. Si el número de réplicas depende de mensajes en una cola, busca escalado por eventos.

Microsoft Learn · [Opciones de VM](https://learn.microsoft.com/es-es/azure/virtual-machines/availability) · [Planes de App Service](https://learn.microsoft.com/es-es/azure/app-service/overview-hosting-plans) · [Opciones de contenedores](https://learn.microsoft.com/es-es/azure/container-apps/compare-options)

**¿Qué cambiarías si una aplicación necesita más memoria por instancia? ¿Y si necesita más instancias?** Intenta responder de memoria. Después abre el mapa del tema o resuelve el caso para comprobar tu respuesta con Microsoft Learn.

### Preguntas AZ-104 del módulo 03

Elige una sola opción en cada caso antes de desplegar la respuesta.

**Caso 1 · Aplicación con control del sistema**

Una aplicación requiere instalar un controlador en el sistema operativo anfitrión. Debe variar automáticamente el número de servidores según la carga y distribuir las instancias entre zonas compatibles. ¿Qué eliges?

- **A.** App Service con escalado horizontal
- **B.** Un conjunto de escalado de VM con varias zonas y reglas de escalado
- **C.** Una VM de mayor tamaño en una zona
- **D.** Container Apps con escalado por eventos

<details>
<summary><img src="../assets/botones/pill-desplegar.svg" height="20" align="absmiddle" alt="Desplegar" /> &nbsp;<b>Ver respuesta y explicación de las cuatro opciones</b></summary>

**Respuesta correcta · B**

Permite personalizar el sistema operativo de las VM y administrar conjuntamente la capacidad y la distribución zonal.

**Por qué se descartan las demás opciones**

- **A.** Permite escalar la aplicación, pero no administrar controladores del sistema anfitrión.
- **C.** Ofrece control del sistema, pero mantiene una única instancia y una única zona.
- **D.** Gestiona réplicas de contenedor sin proporcionar control sobre los controladores del host.

Microsoft Learn · [Disponibilidad de VM](https://learn.microsoft.com/es-es/azure/virtual-machines/availability) · [Planes de App Service](https://learn.microsoft.com/es-es/azure/app-service/overview-hosting-plans) · [Servicios de contenedores](https://learn.microsoft.com/es-es/azure/container-apps/compare-options) · [Conjuntos de escalado](https://learn.microsoft.com/es-es/azure/virtual-machine-scale-sets/overview) · [Control de la VM](https://learn.microsoft.com/es-es/azure/virtual-machines/overview) · [Escalado automático](https://learn.microsoft.com/es-es/azure/virtual-machine-scale-sets/virtual-machine-scale-sets-autoscale-overview)

</details>

**Caso 2 · Publicación con validación previa**

Una API ya funciona en App Service Standard. Cada entrega debe probarse en otra URL del mismo plan y pasar a producción conservando el nombre público actual. Quieres evitar crear otro plan. ¿Qué utilizas?

- **A.** Otra instancia mediante escalado horizontal
- **B.** Una versión etiquetada en Container Registry
- **C.** Una ranura de ensayo y un intercambio con producción
- **D.** Un cambio de tamaño del plan

<details>
<summary><img src="../assets/botones/pill-desplegar.svg" height="20" align="absmiddle" alt="Desplegar" /> &nbsp;<b>Ver respuesta y explicación de las cuatro opciones</b></summary>

**Respuesta correcta · C**

La ranura comparte el plan, tiene dirección propia y permite cambiar la versión publicada bajo el dominio de producción.

**Por qué se descartan las demás opciones**

- **A.** Añade capacidad al mismo despliegue. No crea una URL independiente para otra versión.
- **B.** Almacena una imagen, pero por sí sola no ejecuta la API en una URL de prueba.
- **D.** Cambia las características de las instancias, sin proporcionar un segundo entorno de publicación.

Microsoft Learn · [Planes de App Service](https://learn.microsoft.com/es-es/azure/app-service/overview-hosting-plans) · [Intercambio de ranuras](https://learn.microsoft.com/es-es/azure/app-service/deploy-staging-slots) · [Azure Container Registry](https://learn.microsoft.com/es-es/azure/container-registry/container-registry-intro) · [Disponibilidad de VM](https://learn.microsoft.com/es-es/azure/virtual-machines/availability)

</details>

| Día | Mapa mental | Práctica |
| --- | --- | --- |
| 15 | [Componentes y traslado de una VM](../assets/mapas/dia-15.svg) | [Caso guiado](mapas.md#día-15) · [Preguntas AZ-104](mapas.md#preguntas-az-104-del-día-15) |
| 16 | [Disponibilidad y conjuntos de escalado](../assets/mapas/dia-16.svg) | [Caso guiado](mapas.md#día-16) · [Preguntas AZ-104](mapas.md#preguntas-az-104-del-día-16) |
| 17 | [Plantillas ARM y Bicep](../assets/mapas/dia-17.svg) | [Caso guiado](mapas.md#día-17) · [Preguntas AZ-104](mapas.md#preguntas-az-104-del-día-17) |
| 18 | [Plan de App Service y escalado](../assets/mapas/dia-18.svg) | [Caso guiado](mapas.md#día-18) · [Preguntas AZ-104](mapas.md#preguntas-az-104-del-día-18) |
| 19 | [Ranuras de implementación](../assets/mapas/dia-19.svg) | [Caso guiado](mapas.md#día-19) · [Preguntas AZ-104](mapas.md#preguntas-az-104-del-día-19) |
| 20 | [Registro y ejecución de contenedores](../assets/mapas/dia-20.svg) | [Caso guiado](mapas.md#día-20) · [Preguntas AZ-104](mapas.md#preguntas-az-104-del-día-20) |

---

<div align="center">

[⬅️ 02 · Almacenamiento](../02-storage/README.md) · [🏠 Inicio](../README.md) · [04 · Redes Virtuales ➡️](../04-virtual-networking/README.md)

</div>
