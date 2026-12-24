# Cómputo en mapas

[Plan de 28 días](../00-getting-started/mapas-mentales.md) · [Mapa del módulo 03](../assets/mapas/modulo-03.svg) · [Volver al módulo](README.md)

**¿Qué voy a ejecutar, cómo se despliega y qué ocurre si cambia la demanda?**

Cada día incluye un caso guiado y dos preguntas originales de práctica. Intenta responder antes de abrir las soluciones. También puedes practicar con las [preguntas de síntesis del módulo](README.md#preguntas-az-104-del-módulo-03).

**Ir a las preguntas** · [Día 15](#preguntas-az-104-del-día-15) · [Día 16](#preguntas-az-104-del-día-16) · [Día 17](#preguntas-az-104-del-día-17) · [Día 18](#preguntas-az-104-del-día-18) · [Día 19](#preguntas-az-104-del-día-19) · [Día 20](#preguntas-az-104-del-día-20)

## Día 15

**Repaso con las diapositivas** · [M8 · Tamaño, acceso y escalado de VM](temario.md#m8)

### Componentes y traslado de una VM

[Resolver las dos preguntas de examen](#preguntas-az-104-del-día-15)

**Mapa de componentes**

Coloca la máquina virtual en el centro. Dibuja una rama para la capacidad, otra para los discos, otra para la red y otra para su ubicación.

**Resuelve el caso**

La VM debe pasar a otro grupo de recursos en la misma región. ¿Es la misma operación que trasladarla a otra región?

<details>
<summary><img src="../assets/botones/pill-desplegar.svg" height="20" align="absmiddle" alt="Desplegar" /> &nbsp;<b>Ver el mapa mental y comprobar mi respuesta</b></summary>

![Mapa mental de Componentes y traslado de una VM](../assets/mapas/dia-15.svg)

[Abrir el mapa del día 15 a tamaño completo](../assets/mapas/dia-15.svg)

**Son operaciones distintas.** Cambiar de grupo o suscripción conserva la región. Para un traslado regional puedes usar Azure Resource Mover si el escenario es compatible. En ambos casos revisa las dependencias de la VM.

<!-- repaso:15 -->
#### Cómo se relacionan los componentes

El **tamaño** determina capacidad de proceso y límites de la VM. La **NIC** la conecta a una subred. Los discos administrados del sistema y de datos son recursos persistentes. El disco temporal, cuando existe, puede perder su contenido al desasignar la máquina o moverla de host. El cifrado en el host protege también los datos locales compatibles.

| Estado | Capacidad de cómputo | Facturación de la instancia |
| --- | --- | --- |
| Running | Asignada y en ejecución | Se cobra el cómputo |
| Stopped | Apagada y todavía asignada | Se sigue cobrando el cómputo |
| Deallocated | Capacidad liberada | Cesa el cargo de cómputo de la VM |

> [!TIP]
> Si el usuario apagó el sistema operativo, revisa el estado en Azure. Tras desasignar la VM, los discos y otros recursos pueden seguir generando cargos.

<details>
<summary><img src="../assets/botones/pill-desplegar.svg" height="20" align="absmiddle" alt="Desplegar" /> &nbsp;<b>Ver también el diagrama del caso</b></summary>

```mermaid
flowchart TD
    V["Máquina virtual"] --> T["Tamaño · CPU y memoria"]
    V --> D["Discos · sistema y datos"]
    V --> N["Interfaz · subred e IP"]
    V --> U["Ubicación y organización"]
    U --> G["Grupo o suscripción · traslado de recursos"]
    U --> R["Otra región · Azure Resource Mover"]
```

</details>

</details>

**Prueba una variante**

Marca los discos y la interfaz que habría que revisar. Dibuja el host alrededor de la VM y anota qué protege el cifrado en el host.

Microsoft Learn · [Máquinas virtuales](https://learn.microsoft.com/es-es/azure/virtual-machines/overview) · [Discos](https://learn.microsoft.com/es-es/azure/virtual-machines/disks-types) · [Cifrado en el host](https://learn.microsoft.com/es-es/azure/virtual-machines/disks-enable-host-based-encryption-portal) · [Grupo o suscripción](https://learn.microsoft.com/es-es/azure/azure-resource-manager/management/move-resource-group-and-subscription) · [Otra región](https://learn.microsoft.com/es-es/azure/resource-mover/tutorial-move-region-virtual-machines) · [Estados y facturación](https://learn.microsoft.com/es-es/azure/virtual-machines/states-billing) · [Discos temporales y administrados](https://learn.microsoft.com/es-es/azure/virtual-machines/managed-disks-overview)

#### Preguntas AZ-104 del día 15

Elige una sola opción en cada caso antes de desplegar la respuesta.

**Caso 1 · Costos nocturnos**

Una VM de laboratorio se apaga desde Linux por la noche. El portal indica Stopped y sigue habiendo cargos de cómputo. Debes conservar la máquina y sus discos administrados para mañana. ¿Qué haces?

- **A.** Desasignar la VM y comprobar el estado Deallocated
- **B.** Repetir el apagado dentro de Linux
- **C.** Desconectar el disco de datos
- **D.** Cambiar a una VM de menor tamaño sin desasignarla por la noche

<details>
<summary><img src="../assets/botones/pill-desplegar.svg" height="20" align="absmiddle" alt="Desplegar" /> &nbsp;<b>Ver respuesta y explicación de las cuatro opciones</b></summary>

**Respuesta correcta · A**

Libera la capacidad de proceso. Los discos administrados se conservan y pueden seguir generando cargos.

**Por qué se descartan las demás opciones**

- **B.** La VM puede permanecer asignada al host aunque el sistema operativo esté apagado.
- **C.** Cambia el almacenamiento conectado sin liberar la capacidad de proceso.
- **D.** Reducir el tamaño puede abaratar el cómputo, pero una instancia asignada sigue facturándose.

Microsoft Learn · [Facturación por estado de VM](https://learn.microsoft.com/es-es/azure/virtual-machines/states-billing) · [Discos administrados](https://learn.microsoft.com/es-es/azure/virtual-machines/managed-disks-overview)

</details>

**Caso 2 · Traslado de una aplicación**

Una VM y sus dependencias deben pasar a otra región compatible. Se requiere evaluar las dependencias y preparar el traslado regional desde Azure. ¿Qué herramienta cumple ese propósito?

- **A.** Mover los recursos a otro grupo de la misma suscripción
- **B.** Transferir la VM a otra suscripción con la operación de traslado de ARM
- **C.** Crear una instantánea del disco de datos
- **D.** Usar Azure Resource Mover para preparar el traslado

<details>
<summary><img src="../assets/botones/pill-desplegar.svg" height="20" align="absmiddle" alt="Desplegar" /> &nbsp;<b>Ver respuesta y explicación de las cuatro opciones</b></summary>

**Respuesta correcta · D**

Permite seleccionar la región de destino, revisar dependencias y preparar los recursos compatibles antes de completar el traslado.

**Por qué se descartan las demás opciones**

- **A.** Cambia el grupo administrativo y conserva la región de los recursos.
- **B.** Cambia el ámbito de administración, pero no la ubicación física.
- **C.** Conserva el estado de un disco y deja sin coordinar el resto de los recursos.

Microsoft Learn · [Discos administrados](https://learn.microsoft.com/es-es/azure/virtual-machines/managed-disks-overview) · [Traslado de recursos](https://learn.microsoft.com/es-es/azure/azure-resource-manager/management/move-resource-group-and-subscription) · [Traslado entre regiones](https://learn.microsoft.com/es-es/azure/resource-mover/tutorial-move-region-virtual-machines)

</details>

## Día 16

**Repaso con las diapositivas** · [M8 · Tamaño, acceso y escalado de VM](temario.md#m8)

### Disponibilidad y conjuntos de escalado

[Resolver las dos preguntas de examen](#preguntas-az-104-del-día-16)

**Mapa de decisiones**

Separa dos preguntas. ¿Qué fallo debe tolerar la aplicación? ¿Cuántas instancias debe ejecutar?

**Resuelve el caso**

Necesitas variar el número de VM según la demanda y distribuirlas entre zonas. ¿Qué dos decisiones combinarías?

<details>
<summary><img src="../assets/botones/pill-desplegar.svg" height="20" align="absmiddle" alt="Desplegar" /> &nbsp;<b>Ver el mapa mental y comprobar mi respuesta</b></summary>

![Mapa mental de Disponibilidad y conjuntos de escalado](../assets/mapas/dia-16.svg)

[Abrir el mapa del día 16 a tamaño completo](../assets/mapas/dia-16.svg)

**Un conjunto de escalado de máquinas virtuales (VMSS) distribuido entre zonas** con reglas de escalado. Comprueba que la región y los tamaños elegidos admitan las zonas necesarias.

<!-- repaso:16 -->
#### Cómo se relacionan los componentes

Un **dominio de error** agrupa infraestructura que comparte elementos como alimentación o red. Un **dominio de actualización** identifica máquinas que pueden reiniciarse juntas durante mantenimiento planificado. Una **zona** ofrece separación física en la región. Un conjunto de escalado (VMSS) puede combinar distribución por zonas y reglas de capacidad.

| Mecanismo | Qué distribuye o ajusta | Requisito que resuelve |
| --- | --- | --- |
| Dominio de error | VM entre grupos de hardware | Reducir fallos físicos compartidos |
| Dominio de actualización | Reinicios de mantenimiento | Evitar reinicios simultáneos del conjunto |
| Zonas de disponibilidad | Instancias en ubicaciones separadas | Resistir la pérdida de una zona |
| VMSS | Número de instancias | Ajustar capacidad según demanda |

> [!TIP]
> Una sola VM en una zona sigue siendo una sola instancia. Para tolerar la pérdida de una zona, distribuye réplicas y revisa también los datos.

<details>
<summary><img src="../assets/botones/pill-desplegar.svg" height="20" align="absmiddle" alt="Desplegar" /> &nbsp;<b>Ver también el diagrama del caso</b></summary>

```mermaid
flowchart TD
    A["Diseño de la aplicación"] --> F["Distribución"]
    A --> C["Capacidad"]
    F --> D["Conjunto de disponibilidad · dominios de error y actualización"]
    F --> Z["Zonas · ubicaciones físicas separadas"]
    C --> V["VM Scale Sets · número de instancias"]
```

</details>

</details>

**Prueba una variante**

Dibuja dos VM en un conjunto de disponibilidad y dos VM en zonas diferentes. Señala en cuál de los dibujos puedes afirmar que elegiste zonas distintas.

Microsoft Learn · [Opciones de disponibilidad](https://learn.microsoft.com/es-es/azure/virtual-machines/availability) · [Dominios de error y actualización](https://learn.microsoft.com/es-es/azure/virtual-machines/availability-set-overview) · [Conjuntos de escalado](https://learn.microsoft.com/es-es/azure/virtual-machine-scale-sets/overview)

#### Preguntas AZ-104 del día 16

Elige una sola opción en cada caso antes de desplegar la respuesta.

**Caso 1 · Mantenimiento planificado**

Dos VM pertenecen a un conjunto de disponibilidad. El equipo quiere identificar qué propiedad indica cuáles podrían reiniciarse juntas durante un mantenimiento planificado de la plataforma. ¿Qué debe consultar?

- **A.** El dominio de error
- **B.** El tamaño de la VM
- **C.** El dominio de actualización
- **D.** La región

<details>
<summary><img src="../assets/botones/pill-desplegar.svg" height="20" align="absmiddle" alt="Desplegar" /> &nbsp;<b>Ver respuesta y explicación de las cuatro opciones</b></summary>

**Respuesta correcta · C**

Identifica el conjunto de máquinas que puede recibir mantenimiento y reiniciarse al mismo tiempo.

**Por qué se descartan las demás opciones**

- **A.** Agrupa máquinas que pueden compartir infraestructura física, como energía o red.
- **B.** Describe capacidad y límites de hardware, no el grupo de reinicio.
- **D.** Una región contiene muchos grupos de mantenimiento. No determina qué instancias se actualizan juntas.

Microsoft Learn · [Dominios de error y actualización](https://learn.microsoft.com/es-es/azure/virtual-machines/availability-set-overview) · [Disponibilidad de VM](https://learn.microsoft.com/es-es/azure/virtual-machines/availability)

</details>

**Caso 2 · Continuidad dentro de la región**

Un sitio debe seguir atendiendo solicitudes si una zona deja de estar disponible. El almacenamiento y el balanceador ya toleran ese fallo. Se mantienen dos VM activas y la región admite varias zonas. ¿Cómo las distribuyes?

- **A.** Dos VM en la misma zona y en subredes diferentes
- **B.** Una VM en cada una de dos zonas distintas
- **C.** Dos VM en un conjunto de disponibilidad sin seleccionar zonas
- **D.** Un conjunto de escalado de dos instancias limitado a una zona

<details>
<summary><img src="../assets/botones/pill-desplegar.svg" height="20" align="absmiddle" alt="Desplegar" /> &nbsp;<b>Ver respuesta y explicación de las cuatro opciones</b></summary>

**Respuesta correcta · B**

El fallo de una zona deja una instancia disponible en la otra para recibir tráfico.

**Por qué se descartan las demás opciones**

- **A.** Las subredes separan tráfico y no aíslan el fallo físico de esa zona.
- **C.** Se separan dominios de error y actualización sin garantizar la distribución zonal exigida.
- **D.** Aumenta el número de instancias dentro del mismo límite de fallo.

Microsoft Learn · [Disponibilidad de VM](https://learn.microsoft.com/es-es/azure/virtual-machines/availability) · [Conjuntos de escalado](https://learn.microsoft.com/es-es/azure/virtual-machine-scale-sets/overview)

</details>

## Día 17

**Repaso con las diapositivas** · [M3 · Herramientas y plantillas de Azure](temario.md#m3)

### Plantillas ARM y Bicep

[Resolver las dos preguntas de examen](#preguntas-az-104-del-día-17)

**Flujo de implementación**

Dibuja dos entradas que describan los mismos recursos. Marca cómo se llega a Azure Resource Manager (ARM) y dónde se cambia un parámetro.

**Resuelve el caso**

Recibes una plantilla JSON de ARM y quieres mantenerla en Bicep. ¿En qué sentido haces la conversión y qué revisas?

<details>
<summary><img src="../assets/botones/pill-desplegar.svg" height="20" align="absmiddle" alt="Desplegar" /> &nbsp;<b>Ver el mapa mental y comprobar mi respuesta</b></summary>

![Mapa mental de Plantillas ARM y Bicep](../assets/mapas/dia-17.svg)

[Abrir el mapa del día 17 a tamaño completo](../assets/mapas/dia-17.svg)

**Descompila JSON de ARM a Bicep.** Revisa parámetros, recursos, dependencias y salidas antes de implementar. La conversión puede requerir correcciones manuales.

<!-- repaso:17 -->
#### Cómo se relacionan los componentes

Un archivo **Bicep** expresa el estado deseado. Los parámetros reciben valores del entorno. Las variables reutilizan expresiones. Las declaraciones de recursos indican qué debe existir y las salidas devuelven valores como un identificador. Azure Resource Manager (ARM) procesa la plantilla y respeta las dependencias.

| Operación | Entrada | Resultado |
| --- | --- | --- |
| build | Archivo Bicep | Genera una plantilla ARM en JSON |
| decompile | Plantilla ARM en JSON | Genera Bicep que debes revisar |
| what-if | Plantilla, parámetros y ámbito | Anticipa cambios sin aplicarlos |
| create | Plantilla, parámetros y ámbito | Ejecuta la implementación |

> [!TIP]
> Si te piden anticipar qué recursos cambiarán, usa what-if en el ámbito de destino. Compilar solo transforma el archivo.

<details>
<summary><img src="../assets/botones/pill-desplegar.svg" height="20" align="absmiddle" alt="Desplegar" /> &nbsp;<b>Ver también el diagrama del caso</b></summary>

```mermaid
flowchart TD
    B["Archivo Bicep"] -->|Compilar| J["Plantilla ARM en JSON"]
    J -->|Implementar| R["Azure Resource Manager"]
    R --> A["Recursos en Azure"]
    J -.->|Descompilar y revisar| B
```

</details>

</details>

**Prueba una variante**

Parte de una implementación existente y añade la exportación de la plantilla. Marca dónde cambiarías el tamaño de una VM si está definido como parámetro y dónde si está escrito directamente en el recurso.

Microsoft Learn · [Bicep](https://learn.microsoft.com/es-es/azure/azure-resource-manager/bicep/overview) · [Estructura](https://learn.microsoft.com/es-es/azure/azure-resource-manager/bicep/file) · [Descompilación](https://learn.microsoft.com/es-es/azure/azure-resource-manager/bicep/decompile) · [Exportación](https://learn.microsoft.com/es-es/azure/azure-resource-manager/templates/export-template-portal) · [Vista previa con what-if](https://learn.microsoft.com/es-es/azure/azure-resource-manager/bicep/deploy-what-if)

#### Preguntas AZ-104 del día 17

Elige una sola opción en cada caso antes de desplegar la respuesta.

**Caso 1 · Revisión antes del despliegue**

Tu archivo main.bicep modifica una red existente en rg-app. El responsable quiere ver qué recursos se crearían o modificarían en ese grupo sin aplicar el cambio. ¿Qué operación ejecutas?

- **A.** az bicep build
- **B.** az bicep decompile
- **C.** az deployment group create
- **D.** az deployment group what-if

<details>
<summary><img src="../assets/botones/pill-desplegar.svg" height="20" align="absmiddle" alt="Desplegar" /> &nbsp;<b>Ver respuesta y explicación de las cuatro opciones</b></summary>

**Respuesta correcta · D**

Compara el estado previsto con el ámbito de destino y muestra los cambios esperados sin aplicarlos.

**Por qué se descartan las demás opciones**

- **A.** Compila Bicep a JSON sin compararlo con el estado del grupo.
- **B.** Convierte una plantilla JSON de ARM a Bicep. La entrada ya es Bicep.
- **C.** Ejecuta una implementación real que puede modificar recursos.

Microsoft Learn · [Vista previa con what-if](https://learn.microsoft.com/es-es/azure/azure-resource-manager/bicep/deploy-what-if) · [Estructura de Bicep](https://learn.microsoft.com/es-es/azure/azure-resource-manager/bicep/file) · [Comandos de Bicep](https://learn.microsoft.com/es-es/azure/azure-resource-manager/bicep/bicep-cli)

</details>

**Caso 2 · Migración de plantillas**

El equipo solo conserva el historial de una implementación correcta. Quiere recuperar la plantilla que se usó y mantenerla como código Bicep editable. ¿Qué secuencia sigues?

- **A.** Exportar la plantilla de la implementación, descompilar el JSON y revisar Bicep
- **B.** Exportar el estado actual del grupo y asumir que coincide con la implementación original
- **C.** Ejecutar build sobre el JSON recuperado
- **D.** Usar what-if para generar un archivo Bicep a partir del historial

<details>
<summary><img src="../assets/botones/pill-desplegar.svg" height="20" align="absmiddle" alt="Desplegar" /> &nbsp;<b>Ver respuesta y explicación de las cuatro opciones</b></summary>

**Respuesta correcta · A**

El historial ofrece la plantilla de esa ejecución. La descompilación produce una base que puede requerir ajustes.

**Por qué se descartan las demás opciones**

- **B.** El grupo puede haber cambiado después de la ejecución o contener recursos de otras implementaciones.
- **C.** build toma Bicep como entrada y produce JSON. Aquí se requiere la conversión inversa.
- **D.** La vista previa calcula cambios de una plantilla proporcionada y no reconstruye su código.

Microsoft Learn · [Descompilar a Bicep](https://learn.microsoft.com/es-es/azure/azure-resource-manager/bicep/decompile) · [Exportación de plantillas](https://learn.microsoft.com/es-es/azure/azure-resource-manager/templates/export-template-portal) · [Comandos de Bicep](https://learn.microsoft.com/es-es/azure/azure-resource-manager/bicep/bicep-cli)

</details>

## Día 18

**Repaso con las diapositivas** · [M9 · App Service y contenedores](temario.md#m9)

### Plan de App Service y escalado

[Resolver las dos preguntas de examen](#preguntas-az-104-del-día-18)

**Mapa comparativo**

Dibuja dos aplicaciones alojadas en un plan de App Service. Anota qué comparten y qué se configura para cada aplicación.

**Resuelve el caso**

Necesitas más memoria por instancia. ¿Qué diferencia hay entre elegir un tamaño mayor y añadir más instancias del mismo tamaño?

<details>
<summary><img src="../assets/botones/pill-desplegar.svg" height="20" align="absmiddle" alt="Desplegar" /> &nbsp;<b>Ver el mapa mental y comprobar mi respuesta</b></summary>

![Mapa mental de Plan de App Service y escalado](../assets/mapas/dia-18.svg)

[Abrir el mapa del día 18 a tamaño completo](../assets/mapas/dia-18.svg)

**El escalado vertical permite elegir una instancia con más memoria.** El horizontal aumenta el número de instancias. En un plan dedicado compartido por varias aplicaciones, revisa cómo afecta un cambio de plan a todas ellas.

<!-- repaso:18 -->
#### Cómo se relacionan los componentes

El **plan de App Service** proporciona las instancias y determina qué funciones están disponibles. En un plan dedicado, las aplicaciones comparten capacidad. La **aplicación** contiene el código y ajustes como dominio y TLS. Para la red, identifica quién inicia la conexión.

| Requisito | Característica | Qué cambia |
| --- | --- | --- |
| Más RAM por proceso | Escalado vertical | Tamaño de cada instancia |
| Más solicitudes | Escalado horizontal | Número de instancias del plan |
| Entrada privada | Private Endpoint | El cliente entra por una IP privada |
| Salida a una VNet | Integración con VNet | La aplicación llega a recursos privados |

> [!TIP]
> Si la aplicación debe consultar una base de datos privada, empieza por la salida mediante integración con VNet. Revisa después DNS y permisos.

<details>
<summary><img src="../assets/botones/pill-desplegar.svg" height="20" align="absmiddle" alt="Desplegar" /> &nbsp;<b>Ver también el diagrama del caso</b></summary>

```mermaid
flowchart TD
    P["Plan de App Service"] --> V["Vertical · capacidad por instancia"]
    P --> H["Horizontal · cantidad de instancias"]
    P --> A["Aplicación A"]
    P --> B["Aplicación B"]
```

</details>

</details>

**Prueba una variante**

Escoge una aplicación y añade su dominio DNS personalizado y su certificado TLS. Marca por separado la configuración de red y la de copia de seguridad.

Microsoft Learn · [Dominio personalizado](https://learn.microsoft.com/es-es/azure/app-service/app-service-web-tutorial-custom-domain) · [Planes](https://learn.microsoft.com/es-es/azure/app-service/overview-hosting-plans) · [Escalado](https://learn.microsoft.com/es-es/azure/app-service/manage-scale-up) · [TLS](https://learn.microsoft.com/es-es/azure/app-service/overview-tls) · [Redes](https://learn.microsoft.com/es-es/azure/app-service/networking-features) · [Copias de seguridad](https://learn.microsoft.com/es-es/azure/app-service/manage-backup) · [Integración de salida](https://learn.microsoft.com/es-es/azure/app-service/overview-vnet-integration) · [Acceso privado de entrada](https://learn.microsoft.com/es-es/azure/app-service/overview-private-endpoint)

#### Preguntas AZ-104 del día 18

Elige una sola opción en cada caso antes de desplegar la respuesta.

**Caso 1 · Salida de una aplicación web**

Una aplicación de App Service debe conservar su entrada pública y conectarse a una base de datos que solo tiene IP privada en una VNet. El plan admite las funciones necesarias. ¿Qué configuras en la aplicación para proporcionar la ruta de salida?

- **A.** Un punto de conexión privado de la aplicación web
- **B.** Integración de App Service con la VNet
- **C.** Una restricción de entrada que permita la subred de datos
- **D.** Una ranura de implementación en el mismo plan

<details>
<summary><img src="../assets/botones/pill-desplegar.svg" height="20" align="absmiddle" alt="Desplegar" /> &nbsp;<b>Ver respuesta y explicación de las cuatro opciones</b></summary>

**Respuesta correcta · B**

Permite alcanzar recursos de la red desde la aplicación. También habrá que comprobar DNS y permisos de la base.

**Por qué se descartan las demás opciones**

- **A.** Permite que clientes privados entren en la aplicación. La salida de la aplicación usa otra función.
- **C.** Controla quién puede iniciar una conexión hacia la aplicación.
- **D.** Crea otro entorno de publicación sin establecer por sí sola la ruta de salida.

Microsoft Learn · [Integración con VNet](https://learn.microsoft.com/es-es/azure/app-service/overview-vnet-integration) · [Puntos privados de App Service](https://learn.microsoft.com/es-es/azure/app-service/overview-private-endpoint) · [Red de App Service](https://learn.microsoft.com/es-es/azure/app-service/networking-features)

</details>

**Caso 2 · Memoria por proceso**

Dos aplicaciones comparten un plan dedicado. Un proceso indivisible de una de ellas necesita más RAM de la disponible en cada instancia actual. Se acepta cambiar la capacidad del plan para ambas. ¿Qué acción aborda el límite?

- **A.** Duplicar el número de instancias del mismo tamaño
- **B.** Crear otra ranura en el plan
- **C.** Escalar verticalmente a un tamaño con más memoria
- **D.** Repartir el tráfico entre tres instancias del tamaño actual

<details>
<summary><img src="../assets/botones/pill-desplegar.svg" height="20" align="absmiddle" alt="Desplegar" /> &nbsp;<b>Ver respuesta y explicación de las cuatro opciones</b></summary>

**Respuesta correcta · C**

Aumenta la RAM por instancia para las aplicaciones que comparten el plan.

**Por qué se descartan las demás opciones**

- **A.** Aumenta la capacidad agregada, pero cada proceso conserva el límite de memoria de su instancia.
- **B.** La ranura también consume capacidad del mismo plan.
- **D.** Puede distribuir solicitudes independientes, pero no suma la memoria de tres equipos para un proceso indivisible.

Microsoft Learn · [Planes de App Service](https://learn.microsoft.com/es-es/azure/app-service/overview-hosting-plans) · [Escalado de App Service](https://learn.microsoft.com/es-es/azure/app-service/manage-scale-up)

</details>

## Día 19

**Repaso con las diapositivas** · [M9 · App Service y contenedores](temario.md#m9)

### Ranuras de implementación

[Resolver las dos preguntas de examen](#preguntas-az-104-del-día-19)

**Antes y después**

Dibuja dos columnas, ensayo y producción. Escribe qué versión sirve cada ranura antes y después de un intercambio.

**Resuelve el caso**

La versión 1 está en producción y la versión 2 ya pasó las pruebas en ensayo. ¿Dónde queda la versión 1 después del intercambio?

<details>
<summary><img src="../assets/botones/pill-desplegar.svg" height="20" align="absmiddle" alt="Desplegar" /> &nbsp;<b>Ver el mapa mental y comprobar mi respuesta</b></summary>

![Mapa mental de Ranuras de implementación](../assets/mapas/dia-19.svg)

[Abrir el mapa del día 19 a tamaño completo](../assets/mapas/dia-19.svg)

**La versión 1 queda en ensayo.** Un segundo intercambio permite volver a servir esa versión si se conserva allí. Revisa los valores vinculados a cada ranura porque algunos ajustes permanecen en ella.

<!-- repaso:19 -->
#### Cómo se relacionan los componentes

Una **ranura de implementación** tiene su propio nombre de host y comparte los recursos del plan. Al intercambiar ensayo con producción, algunos elementos acompañan a la versión y otros permanecen vinculados al entorno. El intercambio tampoco deshace cambios realizados en una base de datos externa.

| Elemento | Comportamiento predeterminado | Qué comprobar |
| --- | --- | --- |
| Contenido de la app | Se intercambia | La versión validada llega a producción |
| Ajuste de aplicación | Se intercambia salvo si está fijado | Revisar la marca de configuración |
| Ajuste de ranura | Permanece en su ranura | Conexión propia de cada entorno |
| Dominio personalizado | Permanece en su ranura | Los usuarios conservan su dirección |

> [!TIP]
> Si ensayo y producción usan bases distintas, marca cada cadena de conexión como configuración de ranura antes del intercambio.

<details>
<summary><img src="../assets/botones/pill-desplegar.svg" height="20" align="absmiddle" alt="Desplegar" /> &nbsp;<b>Ver también el diagrama del caso</b></summary>

```mermaid
flowchart LR
    A["Antes · ensayo con v2"] -->|Intercambio| B["Después · producción con v2"]
    C["Antes · producción con v1"] -->|Intercambio| D["Después · ensayo con v1"]
```

</details>

</details>

**Prueba una variante**

Añade una configuración que deba quedarse en ensayo. Dibuja el intercambio inverso y marca el valor de esa configuración en cada ranura.

Microsoft Learn · [Ranuras e intercambio](https://learn.microsoft.com/es-es/azure/app-service/deploy-staging-slots) · [Compatibilidad del plan](https://learn.microsoft.com/es-es/azure/app-service/overview-hosting-plans)

#### Preguntas AZ-104 del día 19

Elige una sola opción en cada caso antes de desplegar la respuesta.

**Caso 1 · Cadenas de conexión durante un intercambio**

Las ranuras ensayo y producción usan bases diferentes. Tras intercambiar el código, la versión nueva debe usar la base de producción y la versión anterior debe usar la de ensayo. ¿Cómo configuras las cadenas antes del intercambio?

- **A.** Usar la misma cadena de producción en ambas ranuras
- **B.** Mantener dos cadenas ordinarias que viajen con el contenido
- **C.** Fijar solo una variable con el número de versión
- **D.** Configurar el valor de cada entorno y marcar la cadena como ajuste de ranura

<details>
<summary><img src="../assets/botones/pill-desplegar.svg" height="20" align="absmiddle" alt="Desplegar" /> &nbsp;<b>Ver respuesta y explicación de las cuatro opciones</b></summary>

**Respuesta correcta · D**

Los valores permanecen vinculados a sus entornos aunque el contenido intercambie posiciones.

**Por qué se descartan las demás opciones**

- **A.** Daría acceso al entorno real también desde ensayo.
- **B.** Al intercambiarlas, la versión de ensayo llevaría su conexión al entorno de producción.
- **C.** La marca de otra variable no determina cómo se intercambian las cadenas de conexión.

Microsoft Learn · [Intercambio de ranuras](https://learn.microsoft.com/es-es/azure/app-service/deploy-staging-slots)

</details>

**Caso 2 · Reversión de la versión publicada**

Tras un intercambio manual, producción sirve v3 y ensayo conserva v2. La v3 tiene un error. No se modificaron datos externos ni se ha vuelto a desplegar código en ensayo. ¿Cómo vuelves a v2 sin recompilar ni cambiar DNS?

- **A.** Reiniciar producción
- **B.** Intercambiar otra vez ensayo y producción
- **C.** Eliminar la ranura de ensayo
- **D.** Aumentar el número de instancias

<details>
<summary><img src="../assets/botones/pill-desplegar.svg" height="20" align="absmiddle" alt="Desplegar" /> &nbsp;<b>Ver respuesta y explicación de las cuatro opciones</b></summary>

**Respuesta correcta · B**

La v2 sigue disponible en ensayo. Un intercambio inverso vuelve a publicarla bajo la URL de producción.

**Por qué se descartan las demás opciones**

- **A.** Vuelve a iniciar el contenido actual, que sigue siendo v3.
- **C.** Eliminaría precisamente el contenido que se quiere recuperar.
- **D.** Crea más capacidad para ejecutar la versión actual y no cambia su código.

Microsoft Learn · [Intercambio de ranuras](https://learn.microsoft.com/es-es/azure/app-service/deploy-staging-slots) · [Planes de App Service](https://learn.microsoft.com/es-es/azure/app-service/overview-hosting-plans)

</details>

## Día 20

**Repaso con las diapositivas** · [M9 · App Service y contenedores](temario.md#m9)

### Registro y ejecución de contenedores

[Resolver las dos preguntas de examen](#preguntas-az-104-del-día-20)

**Mapa de funciones**

Separa el lugar donde se guarda la imagen de los servicios donde se ejecuta. Añade una pista sobre la demanda de la aplicación.

**Resuelve el caso**

Una aplicación debe aumentar o reducir sus réplicas según los mensajes de una cola. ¿Qué servicio de los dos dibujados ofrece ese escalado integrado y dónde puedes guardar la imagen?

<details>
<summary><img src="../assets/botones/pill-desplegar.svg" height="20" align="absmiddle" alt="Desplegar" /> &nbsp;<b>Ver el mapa mental y comprobar mi respuesta</b></summary>

![Mapa mental de Registro y ejecución de contenedores](../assets/mapas/dia-20.svg)

[Abrir el mapa del día 20 a tamaño completo](../assets/mapas/dia-20.svg)

**Azure Container Apps para las réplicas y Azure Container Registry (ACR) para la imagen.** Azure Container Instances (ACI) permite ejecutar un grupo de contenedores sin administrar máquinas virtuales.

<!-- repaso:20 -->
#### Cómo se relacionan los componentes

Una **imagen** empaqueta la aplicación y sus dependencias. Un **registro** almacena sus versiones. Un **contenedor** es una ejecución de la imagen. En Container Apps, una **réplica** es una instancia de una revisión. Dimensionar CPU y memoria por réplica resuelve un problema distinto de aumentar el número de réplicas.

| Servicio | Función | Ejemplo de elección |
| --- | --- | --- |
| ACR | Almacenar y distribuir imágenes | Conservar varias versiones privadas |
| ACI | Ejecutar un grupo de contenedores | Procesar un archivo y terminar |
| Container Apps | Ejecutar y escalar por eventos | Consumir mensajes de una cola |

> [!TIP]
> Si la imagen ya está en ACR y la tarea debe ejecutarse una vez, elige un entorno de ejecución. Comprueba que tenga permiso para extraer la imagen.

<details>
<summary><img src="../assets/botones/pill-desplegar.svg" height="20" align="absmiddle" alt="Desplegar" /> &nbsp;<b>Ver también el diagrama del caso</b></summary>

```mermaid
flowchart TD
    A["Azure Container Registry · imágenes"] -->|Extraer imagen| B["Azure Container Instances"]
    A -->|Extraer imagen| C["Azure Container Apps"]
    B --> D["Ejecutar un grupo de contenedores"]
    C --> E["Escalar réplicas por eventos"]
```

</details>

</details>

**Prueba una variante**

Cambia el caso por una tarea aislada de corta duración. Señala dónde decidirías CPU y memoria por contenedor y dónde indicarías el número de réplicas para una aplicación que escala.

Microsoft Learn · [ACR](https://learn.microsoft.com/es-es/azure/container-registry/container-registry-intro) · [ACI](https://learn.microsoft.com/es-es/azure/container-instances/container-instances-overview) · [Comparación de servicios](https://learn.microsoft.com/es-es/azure/container-apps/compare-options) · [Escalado de réplicas](https://learn.microsoft.com/es-es/azure/container-apps/scale-app) · [Revisiones de Container Apps](https://learn.microsoft.com/es-es/azure/container-apps/revisions)

#### Preguntas AZ-104 del día 20

Elige una sola opción en cada caso antes de desplegar la respuesta.

**Caso 1 · Procesamiento puntual de un archivo**

Una imagen privada ya está en Azure Container Registry. Debes ejecutar un único grupo de contenedores con CPU y memoria definidas, sin clúster, sin plan web y sin servicio permanente. ¿Qué recurso creas para ejecutar el trabajo?

- **A.** Otro repositorio en Azure Container Registry
- **B.** Un plan de App Service sin aplicación
- **C.** Un grupo en Azure Container Instances
- **D.** Una nueva etiqueta para la imagen en el registro

<details>
<summary><img src="../assets/botones/pill-desplegar.svg" height="20" align="absmiddle" alt="Desplegar" /> &nbsp;<b>Ver respuesta y explicación de las cuatro opciones</b></summary>

**Respuesta correcta · C**

Ejecuta directamente los contenedores con recursos asignados. Debes permitir que extraiga la imagen privada.

**Por qué se descartan las demás opciones**

- **A.** Sirve para conservar imágenes. El trabajo necesita un entorno de ejecución.
- **B.** Aporta capacidad para aplicaciones web y por sí solo no inicia el grupo de contenedores.
- **D.** Identifica una versión sin iniciar el proceso que consume el archivo.

Microsoft Learn · [Azure Container Registry](https://learn.microsoft.com/es-es/azure/container-registry/container-registry-intro) · [Azure Container Instances](https://learn.microsoft.com/es-es/azure/container-instances/container-instances-overview) · [Servicios de contenedores](https://learn.microsoft.com/es-es/azure/container-apps/compare-options)

</details>

**Caso 2 · Cola de trabajo intermitente**

Una aplicación de Container Apps consume una cola. Debe llegar a cero réplicas cuando no haya trabajo y volver a ejecutarse al llegar mensajes, incluso sin tráfico HTTP. ¿Qué configuras?

- **A.** Mínimo de cero réplicas y una regla basada en la cola con autenticación válida
- **B.** Mínimo de una réplica y una regla basada en la cola
- **C.** Mínimo de cero y solo una regla de solicitudes HTTP
- **D.** Una tarea que reconstruya la imagen en ACR al cambiar el código

<details>
<summary><img src="../assets/botones/pill-desplegar.svg" height="20" align="absmiddle" alt="Desplegar" /> &nbsp;<b>Ver respuesta y explicación de las cuatro opciones</b></summary>

**Respuesta correcta · A**

El escalador puede observar los mensajes pendientes y activar réplicas aunque no haya ninguna ejecutándose.

**Por qué se descartan las demás opciones**

- **B.** Detectaría el trabajo, pero mantendría al menos una réplica activa.
- **C.** Los mensajes de la cola no son solicitudes HTTP de entrada para esa aplicación.
- **D.** La construcción de imágenes responde a cambios de código y no al número de mensajes pendientes.

Microsoft Learn · [Escalado de Container Apps](https://learn.microsoft.com/es-es/azure/container-apps/scale-app) · [Revisiones de Container Apps](https://learn.microsoft.com/es-es/azure/container-apps/revisions) · [Servicios de contenedores](https://learn.microsoft.com/es-es/azure/container-apps/compare-options) · [Azure Container Registry](https://learn.microsoft.com/es-es/azure/container-registry/container-registry-intro)

</details>
