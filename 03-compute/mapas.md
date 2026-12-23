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

Microsoft Learn · [Máquinas virtuales](https://learn.microsoft.com/es-es/azure/virtual-machines/overview) · [Discos](https://learn.microsoft.com/es-es/azure/virtual-machines/disks-types) · [Cifrado en el host](https://learn.microsoft.com/es-es/azure/virtual-machines/disks-enable-host-based-encryption-portal) · [Grupo o suscripción](https://learn.microsoft.com/es-es/azure/azure-resource-manager/management/move-resource-group-and-subscription) · [Otra región](https://learn.microsoft.com/es-es/azure/resource-mover/tutorial-move-region-virtual-machines)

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

Microsoft Learn · [Opciones de disponibilidad](https://learn.microsoft.com/es-es/azure/virtual-machines/availability) · [Dominios de error y actualización](https://learn.microsoft.com/es-es/azure/virtual-machines/availability-set-overview)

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

Microsoft Learn · [Bicep](https://learn.microsoft.com/es-es/azure/azure-resource-manager/bicep/overview) · [Estructura](https://learn.microsoft.com/es-es/azure/azure-resource-manager/bicep/file) · [Descompilación](https://learn.microsoft.com/es-es/azure/azure-resource-manager/bicep/decompile) · [Exportación](https://learn.microsoft.com/es-es/azure/azure-resource-manager/templates/export-template-portal)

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

Microsoft Learn · [Dominio personalizado](https://learn.microsoft.com/es-es/azure/app-service/app-service-web-tutorial-custom-domain) · [Planes](https://learn.microsoft.com/es-es/azure/app-service/overview-hosting-plans) · [Escalado](https://learn.microsoft.com/es-es/azure/app-service/manage-scale-up) · [TLS](https://learn.microsoft.com/es-es/azure/app-service/overview-tls) · [Redes](https://learn.microsoft.com/es-es/azure/app-service/networking-features) · [Copias de seguridad](https://learn.microsoft.com/es-es/azure/app-service/manage-backup)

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

Microsoft Learn · [ACR](https://learn.microsoft.com/es-es/azure/container-registry/container-registry-intro) · [ACI](https://learn.microsoft.com/es-es/azure/container-instances/container-instances-overview) · [Comparación de servicios](https://learn.microsoft.com/es-es/azure/container-apps/compare-options)
