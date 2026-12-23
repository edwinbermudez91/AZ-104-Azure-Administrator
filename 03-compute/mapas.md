# Cómputo en mapas

[Plan de 28 días](../00-getting-started/mapas-mentales.md) · [Mapa del módulo 03](../assets/mapas/modulo-03.svg) · [Volver al módulo](README.md)

**¿Qué voy a ejecutar, cómo se despliega y qué ocurre si cambia la demanda?**

Intenta resolver el caso con un dibujo antes de abrir el modelo. Después, corrige una relación y prueba la variante.

## Día 15

### Componentes y traslado de una VM

**Mapa de componentes**

Coloca la máquina virtual en el centro. Dibuja una rama para la capacidad, otra para los discos, otra para la red y otra para su ubicación.

**Resuelve el caso**

La VM debe pasar a otro grupo de recursos en la misma región. ¿Es la misma operación que trasladarla a otra región?

<details>
<summary>Ver el mapa mental y comprobar mi respuesta</summary>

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
<summary>Ver también el diagrama del caso</summary>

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

## Día 16

### Disponibilidad y conjuntos de escalado

**Mapa de decisiones**

Separa dos preguntas. ¿Qué fallo debe tolerar la aplicación? ¿Cuántas instancias debe ejecutar?

**Resuelve el caso**

Necesitas variar el número de VM según la demanda y distribuirlas entre zonas. ¿Qué dos decisiones combinarías?

<details>
<summary>Ver el mapa mental y comprobar mi respuesta</summary>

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
<summary>Ver también el diagrama del caso</summary>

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

## Día 17

### Plantillas ARM y Bicep

**Flujo de implementación**

Dibuja dos entradas que describan los mismos recursos. Marca cómo se llega a Azure Resource Manager (ARM) y dónde se cambia un parámetro.

**Resuelve el caso**

Recibes una plantilla JSON de ARM y quieres mantenerla en Bicep. ¿En qué sentido haces la conversión y qué revisas?

<details>
<summary>Ver el mapa mental y comprobar mi respuesta</summary>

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
<summary>Ver también el diagrama del caso</summary>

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

## Día 18

### Plan de App Service y escalado

**Mapa comparativo**

Dibuja dos aplicaciones alojadas en un plan de App Service. Anota qué comparten y qué se configura para cada aplicación.

**Resuelve el caso**

Necesitas más memoria por instancia. ¿Qué diferencia hay entre elegir un tamaño mayor y añadir más instancias del mismo tamaño?

<details>
<summary>Ver el mapa mental y comprobar mi respuesta</summary>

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
<summary>Ver también el diagrama del caso</summary>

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

## Día 19

### Ranuras de implementación

**Antes y después**

Dibuja dos columnas, ensayo y producción. Escribe qué versión sirve cada ranura antes y después de un intercambio.

**Resuelve el caso**

La versión 1 está en producción y la versión 2 ya pasó las pruebas en ensayo. ¿Dónde queda la versión 1 después del intercambio?

<details>
<summary>Ver el mapa mental y comprobar mi respuesta</summary>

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
<summary>Ver también el diagrama del caso</summary>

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

## Día 20

### Registro y ejecución de contenedores

**Mapa de funciones**

Separa el lugar donde se guarda la imagen de los servicios donde se ejecuta. Añade una pista sobre la demanda de la aplicación.

**Resuelve el caso**

Una aplicación debe aumentar o reducir sus réplicas según los mensajes de una cola. ¿Qué servicio de los dos dibujados ofrece ese escalado integrado y dónde puedes guardar la imagen?

<details>
<summary>Ver el mapa mental y comprobar mi respuesta</summary>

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
<summary>Ver también el diagrama del caso</summary>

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
