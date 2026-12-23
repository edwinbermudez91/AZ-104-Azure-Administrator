# Monitorización y respaldo en mapas

[Plan de 28 días](../00-getting-started/mapas-mentales.md) · [Mapa del módulo 05](../assets/mapas/modulo-05.svg) · [Volver al módulo](README.md)

**¿Qué pasó, quién recibe el aviso y cómo recupero el servicio?**

Intenta resolver el caso con un dibujo antes de abrir el modelo. Después, corrige una relación y prueba la variante.

## Día 22

### Métricas, actividad y registros

**Árbol de preguntas**

Parte de una VM que dejó de responder. Separa las preguntas sobre rendimiento, cambios administrativos y actividad interna del recurso.

**Resuelve el caso**

Quieres saber quién eliminó una VM y cómo se comportaba su CPU antes de la eliminación. ¿Qué fuente consultarías para cada pregunta?

<details>
<summary>Ver el mapa mental y comprobar mi respuesta</summary>

![Mapa mental de Métricas, actividad y registros](../assets/mapas/dia-22.svg)

[Abrir el mapa del día 22 a tamaño completo](../assets/mapas/dia-22.svg)

**Consulta el registro de actividad para la eliminación y la métrica de CPU para el rendimiento**, si la serie histórica está disponible. Para analizar registros de recursos, revisa qué categorías se enviaron y a qué destino.

<!-- repaso:22 -->
#### Cómo se relacionan los componentes

Una **métrica** es una serie de valores con marcas de tiempo. El **registro de actividad** recoge eventos de administración de la suscripción. Los **registros de recursos** describen operaciones del servicio según sus categorías disponibles. La configuración de diagnóstico permite enviar los datos a un destino, como un área de trabajo de Log Analytics.

| Pregunta | Fuente | Dato que buscas |
| --- | --- | --- |
| ¿Hubo saturación? | Métrica de CPU | Promedio o máximo en el periodo |
| ¿Quién borró la VM? | Registro de actividad | Autor, operación y resultado |
| ¿Falló la lectura? | Registros de recursos de Blob | Solicitud y código de respuesta |
| ¿Hay un patrón? | Log Analytics | Eventos agrupados con KQL |

> [!TIP]
> El registro de actividad se conserva 90 días en Azure. Para investigar periodos más largos, configura antes la exportación y la retención de destino.

<details>
<summary>Ver también el diagrama del caso</summary>

```mermaid
flowchart LR
    A["¿Qué busco?"] --> B["Quién hizo un cambio"]
    A --> C["Cuánto y cuándo"]
    A --> D["Detalle de operaciones del servicio"]
    B --> E["Registro de actividad"]
    C --> F["Métricas"]
    D --> G["Registros de recursos"]
```

</details>

</details>

**Prueba una variante**

Dibuja la configuración de diagnóstico como una flecha hacia Log Analytics. Elige qué revisarías en las vistas de Insights para una VM, una cuenta de almacenamiento y una red.

Microsoft Learn · [Insights de Storage](https://learn.microsoft.com/es-es/azure/azure-monitor/insights/storage-insights-overview) · [Insights de red](https://learn.microsoft.com/es-es/azure/network-watcher/network-insights-overview) · [Azure Monitor](https://learn.microsoft.com/es-es/azure/azure-monitor/fundamentals/overview) · [Registro de actividad](https://learn.microsoft.com/es-es/azure/azure-monitor/platform/activity-log) · [Configuración de diagnóstico](https://learn.microsoft.com/es-es/azure/azure-monitor/platform/diagnostic-settings) · [Supervisión de VM](https://learn.microsoft.com/es-es/azure/azure-monitor/vm/vminsights-overview) · [Registros de Blob Storage](https://learn.microsoft.com/es-es/azure/storage/blobs/monitor-blob-storage-reference)

## Día 23

### Consultas KQL en Log Analytics

**Flujo de datos**

Imagina una tabla en la que cada fila es un evento. Dibuja qué filas entran, cuáles pasan el filtro y cómo se agrupan.

**Resuelve el caso**

El registro de actividad ya se envía al área de trabajo. Quieres contar los eventos por operación durante las últimas 24 horas. ¿En qué orden van el filtro y el recuento?

<details>
<summary>Ver el mapa mental y comprobar mi respuesta</summary>

![Mapa mental de Consultas KQL en Log Analytics](../assets/mapas/dia-23.svg)

[Abrir el mapa del día 23 a tamaño completo](../assets/mapas/dia-23.svg)

**Primero limita el intervalo y después agrupa.** En el lenguaje de consultas Kusto (KQL), cada operador recibe la tabla que produjo el anterior. El resultado cuenta eventos registrados, que pueden incluir varios registros de una operación.

```kusto
AzureActivity
| where TimeGenerated > ago(24h)
| summarize Total = count() by OperationNameValue
| order by Total desc
```

<!-- repaso:23 -->
#### Cómo se relacionan los componentes

KQL procesa una tabla en cada paso. En AzureActivity, **TimeGenerated** indica cuándo se registró el evento, **Caller** identifica al autor y **OperationNameValue** distingue operaciones. Una operación puede generar varias filas. Cuenta únicamente las filas que respondan a la pregunta.

| Operador | Qué transforma | Ejemplo de uso |
| --- | --- | --- |
| where | Filtra filas | Conservar solo las últimas 24 horas |
| project | Selecciona columnas | Mostrar fecha y autor |
| summarize | Agrupa y calcula | Contar eventos por operación |
| order by | Ordena el resultado | Colocar el total mayor al principio |
| take | Limita la cantidad de filas | Mostrar solo las primeras diez |

> [!TIP]
> Para obtener los diez eventos más recientes, ordena por TimeGenerated en orden descendente antes de usar take 10. Sin orden, la selección puede variar.

<details>
<summary>Ver también el diagrama del caso</summary>

```mermaid
flowchart LR
    T["AzureActivity"] --> F["where · últimas 24 h"]
    F --> S["summarize · contar por operación"]
    S --> O["order by · de mayor a menor"]
```

</details>

</details>

**Prueba una variante**

Cambia la pregunta por «¿cuántos eventos hay por autor?». Sustituye `OperationNameValue` por `Caller` y dibuja las dos columnas que saldrían.

Microsoft Learn · [Consultas de registros](https://learn.microsoft.com/es-es/azure/azure-monitor/logs/get-started-queries) · [Columnas de AzureActivity](https://learn.microsoft.com/es-es/azure/azure-monitor/reference/tables/azureactivity) · [Log Analytics](https://learn.microsoft.com/es-es/azure/azure-monitor/logs/log-analytics-tutorial)

## Día 24

### Alertas y grupos de acciones

**Flujo de una alerta**

Dibuja por separado la condición que detecta un problema y la acción que avisa al equipo.

**Resuelve el caso**

Durante un mantenimiento quieres conservar las alertas generadas y suprimir los avisos. ¿Dónde aplicarías el horario?

<details>
<summary>Ver el mapa mental y comprobar mi respuesta</summary>

![Mapa mental de Alertas y grupos de acciones](../assets/mapas/dia-24.svg)

[Abrir el mapa del día 24 a tamaño completo](../assets/mapas/dia-24.svg)

**Programa una regla de procesamiento de alertas** que suprima los grupos de acciones durante esa ventana. La regla de alerta puede seguir generando alertas.

<!-- repaso:24 -->
#### Cómo se relacionan los componentes

El **ámbito** identifica el recurso supervisado. La **condición** combina la señal y el criterio de evaluación. Por ejemplo, una regla puede medir cada minuto el promedio de CPU de los últimos cinco minutos. La frecuencia de evaluación y la ventana de datos responden a preguntas distintas.

| Componente | Qué configura | Ejemplo |
| --- | --- | --- |
| Regla de alerta | Cuándo se genera la alerta | Promedio de CPU superior al 85 % |
| Grupo de acciones | Cómo responder | Correo al equipo o llamada a un webhook |
| Regla de procesamiento | Cambios en las acciones de alertas | Silenciar avisos durante mantenimiento |

> [!TIP]
> Si debes conservar la alerta y evitar correos durante dos horas, suprime las acciones con una regla programada. Deshabilitar la alerta impediría generarla.

<details>
<summary>Ver también el diagrama del caso</summary>

```mermaid
flowchart TD
    A["Señal · CPU"] --> B["Regla de alerta · condición"]
    B -->|Se cumple| C["Alerta generada"]
    C --> D{"¿Suprimir acciones por horario?"}
    D -->|Sí| E["Alerta sin aviso"]
    D -->|No| F["Grupo de acciones · notificación"]
```

</details>

</details>

**Prueba una variante**

Cambia el correo por otra acción. Marca el grupo que modificarías y explica qué parte del flujo mantiene el umbral de CPU.

Microsoft Learn · [Alertas](https://learn.microsoft.com/es-es/azure/azure-monitor/alerts/alerts-overview) · [Reglas de procesamiento](https://learn.microsoft.com/es-es/azure/azure-monitor/alerts/alerts-processing-rules) · [Grupos de acciones](https://learn.microsoft.com/es-es/azure/azure-monitor/alerts/action-groups) · [Reglas de métricas](https://learn.microsoft.com/es-es/azure/azure-monitor/alerts/alerts-create-metric-alert-rule)

## Día 25

### Azure Backup y restauración

**Línea de tiempo**

Sitúa una copia correcta, un cambio accidental y una restauración en una línea. Dibuja encima la política de frecuencia y retención.

**Resuelve el caso**

Una VM se dañó a las 15:00. Hay puntos de recuperación válidos de las 12:00 y las 16:00. ¿Cuál usarías para volver al estado más reciente anterior al daño?

<details>
<summary>Ver el mapa mental y comprobar mi respuesta</summary>

![Mapa mental de Azure Backup y restauración](../assets/mapas/dia-25.svg)

[Abrir el mapa del día 25 a tamaño completo](../assets/mapas/dia-25.svg)

**El de las 12:00.** Comprueba los cambios que tendrías que recuperar entre las 12:00 y las 15:00. La retención determina qué puntos siguen disponibles.

<!-- repaso:25 -->
#### Cómo se relacionan los componentes

El **almacén** administra la protección de cargas compatibles. La **directiva** define la frecuencia y la retención. El **punto de recuperación** representa un estado al que se puede volver. La eliminación temporal protege datos de copia eliminados durante otro intervalo. No sustituye la programación de copias.

| Qué proteger | Tipo de almacén | Distinción clave |
| --- | --- | --- |
| VM de Azure | Recovery Services | Copia de la máquina virtual |
| Azure Files | Recovery Services | Protección del recurso compartido |
| Disco administrado | Backup vault | Azure Disk Backup para el disco individual |
| Blobs en bloques | Backup vault | Protección de blobs compatibles |

> [!TIP]
> Distingue una VM completa de un disco independiente. Para restaurar tras un daño, elige el último punto válido anterior al incidente y verifica el resultado.

<details>
<summary>Ver también el diagrama del caso</summary>

```mermaid
flowchart TD
    A["VM protegida · almacén de Recovery Services"] --> B["Directiva · frecuencia y retención"]
    B --> C["12:00 · estado correcto"]
    C --> D["15:00 · daño"]
    D --> E["16:00 · copia posterior"]
    C -->|Punto elegido| F["Restaurar y validar"]
```

</details>

</details>

**Prueba una variante**

Contrasta una VM de Azure en un almacén de Recovery Services con blobs protegidos mediante un almacén de Backup. Anota qué informe revisarías para detectar tareas fallidas y qué alerta querrías recibir.

Microsoft Learn · [Alertas de Backup](https://learn.microsoft.com/es-es/azure/backup/backup-azure-monitoring-built-in-monitor) · [Azure Backup](https://learn.microsoft.com/es-es/azure/backup/backup-overview) · [Almacén de Recovery Services](https://learn.microsoft.com/es-es/azure/backup/backup-azure-recovery-services-vault-overview) · [Almacén de Backup](https://learn.microsoft.com/es-es/azure/backup/backup-vault-overview) · [Informes de Backup](https://learn.microsoft.com/es-es/azure/backup/configure-reports) · [Protección de Azure Files](https://learn.microsoft.com/es-es/azure/backup/azure-file-share-backup-overview) · [Azure Disk Backup](https://learn.microsoft.com/es-es/azure/backup/disk-backup-overview) · [Eliminación temporal de copias](https://learn.microsoft.com/es-es/azure/backup/backup-azure-security-feature-cloud)

## Día 26

### Azure Site Recovery y continuidad

**Árbol de decisión**

Dibuja dos incidentes. En uno hay que recuperar datos anteriores. En el otro hay que mantener una aplicación en funcionamiento desde otra región.

**Resuelve el caso**

Se pierde la región principal y tienes VM replicadas con Site Recovery. ¿Qué operación permite iniciarlas en la región secundaria?

<details>
<summary>Ver el mapa mental y comprobar mi respuesta</summary>

![Mapa mental de Azure Site Recovery y continuidad](../assets/mapas/dia-26.svg)

[Abrir el mapa del día 26 a tamaño completo](../assets/mapas/dia-26.svg)

**La conmutación por error de Azure Site Recovery (ASR).** Elige un punto de recuperación disponible y comprueba que las máquinas y sus dependencias funcionan en el destino.

<!-- repaso:26 -->
#### Cómo se relacionan los componentes

La **replicación** mantiene una copia de la carga en el destino. Una **conmutación de prueba** sirve para verificar el plan sin trasladar a los usuarios. En una conmutación real, valida las VM y sus dependencias antes de confirmar el punto elegido. Después, la reprotección establece la replicación en la dirección inversa para preparar el regreso.

| Acción | Finalidad | Qué verificar |
| --- | --- | --- |
| Restaurar con Backup | Volver a un estado anterior | Integridad de los datos recuperados |
| Test failover | Ensayar la recuperación | Red de prueba aislada y limpieza posterior |
| Failover | Activar el entorno secundario | Punto elegido, red y aplicación |
| Reproteger | Replicar en sentido inverso | Estado de la replicación hacia el origen |
| Failback | Regresar a la región original | Origen disponible y datos sincronizados |

> [!TIP]
> Si se pide demostrar que el plan funciona mientras producción sigue activa, elige una conmutación de prueba en una red aislada.

<details>
<summary>Ver también el diagrama del caso</summary>

```mermaid
flowchart TD
    A["Objetivo de recuperación"] --> B["Recuperar datos anteriores"]
    A --> C["Reanudar el servicio en otra región"]
    B --> D["Azure Backup · restaurar un punto"]
    C --> E["Site Recovery · replicación previa"]
    E --> F["Conmutación por error"]
    F --> G["Validar servicio en la región secundaria"]
```

</details>

</details>

**Prueba una variante**

Cambia el incidente por el borrado accidental de un archivo con copia disponible. Señala la otra rama y explica qué estado quieres recuperar.

Microsoft Learn · [Site Recovery](https://learn.microsoft.com/es-es/azure/site-recovery/site-recovery-overview) · [Azure Backup](https://learn.microsoft.com/es-es/azure/backup/backup-overview) · [Simulacro aislado](https://learn.microsoft.com/es-es/azure/site-recovery/azure-to-azure-tutorial-dr-drill) · [Conmutación y retorno](https://learn.microsoft.com/es-es/azure/site-recovery/azure-to-azure-tutorial-failover-failback)
