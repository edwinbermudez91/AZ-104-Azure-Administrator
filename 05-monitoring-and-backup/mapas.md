# Monitorización y respaldo en mapas

[Plan de 28 días](../00-getting-started/mapas-mentales.md) · [Mapa del módulo 05](../assets/mapas/modulo-05.svg) · [Volver al módulo](README.md)

**¿Qué pasó, quién recibe el aviso y cómo recupero el servicio?**

Cada día incluye un caso guiado y dos preguntas originales de práctica. Intenta responder antes de abrir las soluciones. También puedes practicar con las [preguntas de síntesis del módulo](README.md#preguntas-az-104-del-módulo-05).

**Ir a las preguntas** · [Día 22](#preguntas-az-104-del-día-22) · [Día 23](#preguntas-az-104-del-día-23) · [Día 24](#preguntas-az-104-del-día-24) · [Día 25](#preguntas-az-104-del-día-25) · [Día 26](#preguntas-az-104-del-día-26)

## Día 22

**Repaso con las diapositivas** · [M12 · Recopilación, consultas y alertas](temario.md#m12)

### Métricas, actividad y registros

[Resolver las dos preguntas de examen](#preguntas-az-104-del-día-22)

**Árbol de preguntas**

Parte de una VM que dejó de responder. Separa las preguntas sobre rendimiento, cambios administrativos y actividad interna del recurso.

**Resuelve el caso**

Quieres saber quién eliminó una VM y cómo se comportaba su CPU antes de la eliminación. ¿Qué fuente consultarías para cada pregunta?

<details>
<summary><img src="../assets/botones/pill-desplegar.svg" height="20" align="absmiddle" alt="Desplegar" /> &nbsp;<b>Ver el mapa mental y comprobar mi respuesta</b></summary>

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
<summary><img src="../assets/botones/pill-desplegar.svg" height="20" align="absmiddle" alt="Desplegar" /> &nbsp;<b>Ver también el diagrama del caso</b></summary>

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

#### Preguntas AZ-104 del día 22

Elige una sola opción en cada caso antes de desplegar la respuesta.

**Caso 1 · Investigación de seis meses**

Auditoría necesita consultar con KQL quién eliminó recursos durante los próximos seis meses y disponer del historial completo al final del periodo. ¿Qué configuras desde hoy?

- **A.** Solo el registro de actividad predeterminado
- **B.** La exportación de métricas de CPU a Log Analytics
- **C.** El envío del registro de actividad de la suscripción a Log Analytics con retención suficiente
- **D.** Una alerta por cada eliminación sin exportar el registro

<details>
<summary><img src="../assets/botones/pill-desplegar.svg" height="20" align="absmiddle" alt="Desplegar" /> &nbsp;<b>Ver respuesta y explicación de las cuatro opciones</b></summary>

**Respuesta correcta · C**

Los eventos administrativos quedarán disponibles para KQL en AzureActivity durante el periodo requerido si se configura la retención apropiada.

**Por qué se descartan las demás opciones**

- **A.** Conserva los eventos durante 90 días. Al sexto mes faltarían eventos iniciales.
- **B.** Las métricas de CPU no identifican las operaciones administrativas de eliminación.
- **D.** Las notificaciones no crean por sí solas el historial consultable de eventos en el área de trabajo.

Microsoft Learn · [Registro de actividad](https://learn.microsoft.com/es-es/azure/azure-monitor/platform/activity-log) · [Configuración de diagnóstico](https://learn.microsoft.com/es-es/azure/azure-monitor/platform/diagnostic-settings) · [Columnas de AzureActivity](https://learn.microsoft.com/es-es/azure/azure-monitor/reference/tables/azureactivity)

</details>

**Caso 2 · Lecturas denegadas en Blob**

Una aplicación recibe errores 403 al descargar blobs. Para las próximas solicitudes necesitas consultar con KQL el estado HTTP y la operación de lectura concreta. ¿Qué datos envías al área de trabajo?

- **A.** Registros de lectura del servicio Blob mediante una configuración de diagnóstico
- **B.** Solo el registro de actividad de la suscripción
- **C.** Solo métricas de transacciones agregadas
- **D.** Solo registros de escritura de Blob

<details>
<summary><img src="../assets/botones/pill-desplegar.svg" height="20" align="absmiddle" alt="Desplegar" /> &nbsp;<b>Ver respuesta y explicación de las cuatro opciones</b></summary>

**Respuesta correcta · A**

La categoría de lectura recoge operaciones sobre los datos y permite consultar detalles de las solicitudes.

**Por qué se descartan las demás opciones**

- **B.** Recoge operaciones administrativas. La descarga es una operación sobre el contenido de Blob.
- **C.** Permiten detectar una tendencia, pero no reconstruir todos los campos de una solicitud individual.
- **D.** La descarga es una lectura y queda fuera de esa categoría.

Microsoft Learn · [Registros de Blob](https://learn.microsoft.com/es-es/azure/storage/blobs/monitor-blob-storage-reference) · [Registro de actividad](https://learn.microsoft.com/es-es/azure/azure-monitor/platform/activity-log) · [Configuración de diagnóstico](https://learn.microsoft.com/es-es/azure/azure-monitor/platform/diagnostic-settings) · [Métricas de Azure Monitor](https://learn.microsoft.com/es-es/azure/azure-monitor/metrics/data-platform-metrics)

</details>

## Día 23

**Repaso con las diapositivas** · [M12 · Recopilación, consultas y alertas](temario.md#m12)

### Consultas KQL en Log Analytics

[Resolver las dos preguntas de examen](#preguntas-az-104-del-día-23)

**Flujo de datos**

Imagina una tabla en la que cada fila es un evento. Dibuja qué filas entran, cuáles pasan el filtro y cómo se agrupan.

**Resuelve el caso**

El registro de actividad ya se envía al área de trabajo. Quieres contar los eventos por operación durante las últimas 24 horas. ¿En qué orden van el filtro y el recuento?

<details>
<summary><img src="../assets/botones/pill-desplegar.svg" height="20" align="absmiddle" alt="Desplegar" /> &nbsp;<b>Ver el mapa mental y comprobar mi respuesta</b></summary>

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
<summary><img src="../assets/botones/pill-desplegar.svg" height="20" align="absmiddle" alt="Desplegar" /> &nbsp;<b>Ver también el diagrama del caso</b></summary>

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

#### Preguntas AZ-104 del día 23

Elige una sola opción en cada caso antes de desplegar la respuesta.

**Caso 1 · Diez eventos recientes**

AzureActivity ya contiene eventos de varias semanas. ¿Qué consulta KQL devuelve los diez registros más recientes de las últimas 24 horas en orden descendente?

- **A.** `AzureActivity | take 10 | order by TimeGenerated desc`
- **B.** `AzureActivity | where TimeGenerated > ago(24h) | order by TimeGenerated desc | take 10`
- **C.** `AzureActivity | where TimeGenerated > ago(24h) | order by TimeGenerated asc | take 10`
- **D.** `AzureActivity | where TimeGenerated > ago(24h) | summarize count() by Caller | take 10`

<details>
<summary><img src="../assets/botones/pill-desplegar.svg" height="20" align="absmiddle" alt="Desplegar" /> &nbsp;<b>Ver respuesta y explicación de las cuatro opciones</b></summary>

**Respuesta correcta · B**

Primero limita el intervalo, después coloca lo más reciente al principio y por último conserva diez filas.

**Por qué se descartan las demás opciones**

- **A.** Selecciona diez filas antes de ordenarlas y omite el filtro temporal.
- **C.** El orden ascendente selecciona los diez registros más antiguos del intervalo.
- **D.** Devuelve recuentos agrupados por autor y pierde las filas individuales.

Microsoft Learn · [Operadores de consulta](https://learn.microsoft.com/es-es/azure/azure-monitor/logs/get-started-queries) · [Columnas de AzureActivity](https://learn.microsoft.com/es-es/azure/azure-monitor/reference/tables/azureactivity) · [Log Analytics](https://learn.microsoft.com/es-es/azure/azure-monitor/logs/log-analytics-tutorial) · [Operador take](https://learn.microsoft.com/es-es/kusto/query/take-operator?view=microsoft-fabric) · [Ordenar resultados](https://learn.microsoft.com/es-es/kusto/query/sort-operator?view=microsoft-fabric)

</details>

**Caso 2 · Recuento por autor**

Después de filtrar AzureActivity al intervalo requerido, debes producir una fila por autor con el total de eventos. Se cuentan filas, incluso cuando corresponden a la misma operación. ¿Qué expresión agregas?

- **A.** `project Caller, OperationNameValue`
- **B.** `summarize Total=count() by OperationNameValue`
- **C.** `summarize Total=count()`
- **D.** `summarize Total=count() by Caller`

<details>
<summary><img src="../assets/botones/pill-desplegar.svg" height="20" align="absmiddle" alt="Desplegar" /> &nbsp;<b>Ver respuesta y explicación de las cuatro opciones</b></summary>

**Respuesta correcta · D**

Agrupa por Caller y cuenta cada fila del grupo bajo la columna Total.

**Por qué se descartan las demás opciones**

- **A.** Selecciona columnas y conserva una fila por evento.
- **B.** Agrupa por operación y no por la persona o identidad que la inició.
- **C.** Calcula el total de todas las filas en un solo grupo.

Microsoft Learn · [Operadores de consulta](https://learn.microsoft.com/es-es/azure/azure-monitor/logs/get-started-queries) · [Columnas de AzureActivity](https://learn.microsoft.com/es-es/azure/azure-monitor/reference/tables/azureactivity) · [Log Analytics](https://learn.microsoft.com/es-es/azure/azure-monitor/logs/log-analytics-tutorial) · [Agregar con summarize](https://learn.microsoft.com/es-es/kusto/query/summarize-operator)

</details>

## Día 24

**Repaso con las diapositivas** · [M12 · Recopilación, consultas y alertas](temario.md#m12)

### Alertas y grupos de acciones

[Resolver las dos preguntas de examen](#preguntas-az-104-del-día-24)

**Flujo de una alerta**

Dibuja por separado la condición que detecta un problema y la acción que avisa al equipo.

**Resuelve el caso**

Durante un mantenimiento quieres conservar las alertas generadas y suprimir los avisos. ¿Dónde aplicarías el horario?

<details>
<summary><img src="../assets/botones/pill-desplegar.svg" height="20" align="absmiddle" alt="Desplegar" /> &nbsp;<b>Ver el mapa mental y comprobar mi respuesta</b></summary>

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
<summary><img src="../assets/botones/pill-desplegar.svg" height="20" align="absmiddle" alt="Desplegar" /> &nbsp;<b>Ver también el diagrama del caso</b></summary>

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

#### Preguntas AZ-104 del día 24

Elige una sola opción en cada caso antes de desplegar la respuesta.

**Caso 1 · Mantenimiento recurrente**

Cada domingo entre las 02:00 y las 03:00 se reinician varias VM de un grupo. Quieres conservar las alertas de ese intervalo sin ejecutar sus grupos de acciones y reanudar los avisos automáticamente. ¿Qué configuras?

- **A.** Deshabilitar las reglas de alerta cada domingo
- **B.** Eliminar los destinatarios del grupo de acciones
- **C.** Una regla de procesamiento con ámbito en el grupo y supresión programada
- **D.** Subir permanentemente el umbral de CPU

<details>
<summary><img src="../assets/botones/pill-desplegar.svg" height="20" align="absmiddle" alt="Desplegar" /> &nbsp;<b>Ver respuesta y explicación de las cuatro opciones</b></summary>

**Respuesta correcta · C**

Actúa sobre las alertas generadas solo en el ámbito y el horario configurados, sin eliminar las reglas originales.

**Por qué se descartan las demás opciones**

- **A.** Durante la desactivación dejarían de generarse las alertas que necesitas conservar.
- **B.** Cambiaría el grupo compartido también para otros recursos y exigiría restaurar sus destinatarios.
- **D.** Modificaría la detección durante toda la semana y podría ocultar incidentes reales.

Microsoft Learn · [Procesamiento de alertas](https://learn.microsoft.com/es-es/azure/azure-monitor/alerts/alerts-processing-rules) · [Alertas de Azure Monitor](https://learn.microsoft.com/es-es/azure/azure-monitor/alerts/alerts-overview) · [Grupos de acciones](https://learn.microsoft.com/es-es/azure/azure-monitor/alerts/action-groups)

</details>

**Caso 2 · Duración y frecuencia de evaluación**

Debes evaluar cada minuto si la CPU media de los cinco minutos anteriores supera el 85 %. La métrica admite ambos intervalos. ¿Qué combinación configuras en la regla?

- **A.** Promedio, ventana de cinco minutos y frecuencia de un minuto
- **B.** Máximo, ventana de cinco minutos y frecuencia de un minuto
- **C.** Promedio, ventana de un minuto y frecuencia de cinco minutos
- **D.** Promedio, ventana de cinco minutos y frecuencia de cinco minutos

<details>
<summary><img src="../assets/botones/pill-desplegar.svg" height="20" align="absmiddle" alt="Desplegar" /> &nbsp;<b>Ver respuesta y explicación de las cuatro opciones</b></summary>

**Respuesta correcta · A**

Cada minuto se compara con el umbral una media calculada sobre los cinco minutos anteriores.

**Por qué se descartan las demás opciones**

- **B.** Bastaría un pico dentro de la ventana aunque el promedio fuera bajo.
- **C.** Intercambia la duración de los datos y la periodicidad de evaluación.
- **D.** Calcula la media solicitada, pero comprueba la condición con menor frecuencia.

Microsoft Learn · [Alertas de métricas](https://learn.microsoft.com/es-es/azure/azure-monitor/alerts/alerts-create-metric-alert-rule) · [Alertas de Azure Monitor](https://learn.microsoft.com/es-es/azure/azure-monitor/alerts/alerts-overview) · [Grupos de acciones](https://learn.microsoft.com/es-es/azure/azure-monitor/alerts/action-groups)

</details>

## Día 25

**Repaso con las diapositivas** · [M10 · Copias de seguridad y recuperación](temario.md#m10)

### Azure Backup y restauración

[Resolver las dos preguntas de examen](#preguntas-az-104-del-día-25)

**Línea de tiempo**

Sitúa una copia correcta, un cambio accidental y una restauración en una línea. Dibuja encima la política de frecuencia y retención.

**Resuelve el caso**

Una VM se dañó a las 15:00. Hay puntos de recuperación válidos de las 12:00 y las 16:00. ¿Cuál usarías para volver al estado más reciente anterior al daño?

<details>
<summary><img src="../assets/botones/pill-desplegar.svg" height="20" align="absmiddle" alt="Desplegar" /> &nbsp;<b>Ver el mapa mental y comprobar mi respuesta</b></summary>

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
<summary><img src="../assets/botones/pill-desplegar.svg" height="20" align="absmiddle" alt="Desplegar" /> &nbsp;<b>Ver también el diagrama del caso</b></summary>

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

#### Preguntas AZ-104 del día 25

Elige una sola opción en cada caso antes de desplegar la respuesta.

**Caso 1 · Protección de un disco independiente**

Necesitas proteger un disco administrado de Azure de forma independiente del resto de la VM con Azure Disk Backup. ¿Qué recurso debes preparar para administrar esa protección?

- **A.** Un almacén de Recovery Services con una directiva de VM completa
- **B.** Una cuenta de almacenamiento con control de versiones de blobs
- **C.** Una directiva de replicación de Site Recovery
- **D.** Un almacén de Backup con una directiva de Azure Disk Backup

<details>
<summary><img src="../assets/botones/pill-desplegar.svg" height="20" align="absmiddle" alt="Desplegar" /> &nbsp;<b>Ver respuesta y explicación de las cuatro opciones</b></summary>

**Respuesta correcta · D**

Es el tipo de almacén que administra la protección mediante instantáneas del disco seleccionado.

**Por qué se descartan las demás opciones**

- **A.** Protege la máquina mediante la modalidad de VM y no configura Azure Disk Backup para el disco independiente.
- **B.** El versionado de objetos en la cuenta no configura la protección del disco administrado.
- **C.** Se orienta a la continuidad de la carga ante un desastre. El requisito es la protección individual del disco.

Microsoft Learn · [Azure Disk Backup](https://learn.microsoft.com/es-es/azure/backup/disk-backup-overview) · [Almacén de Backup](https://learn.microsoft.com/es-es/azure/backup/backup-vault-overview) · [Almacén de Recovery Services](https://learn.microsoft.com/es-es/azure/backup/backup-azure-recovery-services-vault-overview) · [Azure Site Recovery](https://learn.microsoft.com/es-es/azure/site-recovery/site-recovery-overview)

</details>

**Caso 2 · Punto de recuperación utilizable**

Un archivo se dañó a las 14:20. Hay copias válidas a las 08:00, 13:00 y 16:00. La tarea de las 14:00 falló sin crear punto de recuperación. ¿Cuál es el punto más reciente que permite volver al estado anterior al daño?

- **A.** 08:00
- **B.** 13:00
- **C.** 14:00
- **D.** 16:00

<details>
<summary><img src="../assets/botones/pill-desplegar.svg" height="20" align="absmiddle" alt="Desplegar" /> &nbsp;<b>Ver respuesta y explicación de las cuatro opciones</b></summary>

**Respuesta correcta · B**

Es el último punto completado antes de las 14:20. Conviene verificar después los cambios pendientes.

**Por qué se descartan las demás opciones**

- **A.** Es anterior al incidente, pero perderías más cambios que con el punto válido de las 13:00.
- **C.** Una tarea programada que no produjo un punto de recuperación no aporta una copia utilizable.
- **D.** Se tomó después del daño y puede conservar el archivo ya afectado.

Microsoft Learn · [Azure Backup](https://learn.microsoft.com/es-es/azure/backup/backup-overview) · [Copias de máquinas virtuales](https://learn.microsoft.com/es-es/azure/backup/backup-azure-vms-introduction) · [Restauración de archivos](https://learn.microsoft.com/es-es/azure/backup/backup-azure-restore-files-from-vm)

</details>

## Día 26

**Repaso con las diapositivas** · [M10 · Copias de seguridad y recuperación](temario.md#m10)

### Azure Site Recovery y continuidad

[Resolver las dos preguntas de examen](#preguntas-az-104-del-día-26)

**Árbol de decisión**

Dibuja dos incidentes. En uno hay que recuperar datos anteriores. En el otro hay que mantener una aplicación en funcionamiento desde otra región.

**Resuelve el caso**

Se pierde la región principal y tienes VM replicadas con Site Recovery. ¿Qué operación permite iniciarlas en la región secundaria?

<details>
<summary><img src="../assets/botones/pill-desplegar.svg" height="20" align="absmiddle" alt="Desplegar" /> &nbsp;<b>Ver el mapa mental y comprobar mi respuesta</b></summary>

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
<summary><img src="../assets/botones/pill-desplegar.svg" height="20" align="absmiddle" alt="Desplegar" /> &nbsp;<b>Ver también el diagrama del caso</b></summary>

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

#### Preguntas AZ-104 del día 26

Elige una sola opción en cada caso antes de desplegar la respuesta.

**Caso 1 · Ensayo sin interrumpir producción**

El equipo debe demostrar que las VM replicadas pueden arrancar en la región secundaria sin redirigir a los usuarios ni interferir con producción. ¿Qué operación y entorno eliges?

- **A.** Una conmutación de prueba en una red aislada y limpieza al finalizar
- **B.** Una conmutación real y confirmación inmediata
- **C.** Una conmutación de prueba en la misma red de producción sin aislar las copias
- **D.** Una reprotección en dirección inversa

<details>
<summary><img src="../assets/botones/pill-desplegar.svg" height="20" align="absmiddle" alt="Desplegar" /> &nbsp;<b>Ver respuesta y explicación de las cuatro opciones</b></summary>

**Respuesta correcta · A**

Permite validar las máquinas de prueba y sus dependencias manteniendo la carga original en funcionamiento.

**Por qué se descartan las demás opciones**

- **B.** Cambia el entorno que se está recuperando y omite la validación previa a la confirmación.
- **C.** Las máquinas de prueba podrían interferir con servicios activos y no se garantiza el aislamiento requerido.
- **D.** Se utiliza después de una conmutación real para restablecer la replicación hacia el origen.

Microsoft Learn · [Simulacro de recuperación](https://learn.microsoft.com/es-es/azure/site-recovery/azure-to-azure-tutorial-dr-drill) · [Azure Site Recovery](https://learn.microsoft.com/es-es/azure/site-recovery/site-recovery-overview) · [Conmutación y retorno](https://learn.microsoft.com/es-es/azure/site-recovery/azure-to-azure-tutorial-failover-failback)

</details>

**Caso 2 · Preparar el retorno**

Ya se confirmó la conmutación de las VM a la región secundaria. La región original vuelve a estar disponible y debes sincronizar allí los cambios realizados durante la contingencia antes del retorno. ¿Qué operación corresponde ahora?

- **A.** Ejecutar otra conmutación de prueba
- **B.** Volver de inmediato a las máquinas originales sin replicar
- **C.** Reproteger las VM hacia la región original y esperar a que se sincronicen
- **D.** Limpiar los recursos de una prueba de recuperación

<details>
<summary><img src="../assets/botones/pill-desplegar.svg" height="20" align="absmiddle" alt="Desplegar" /> &nbsp;<b>Ver respuesta y explicación de las cuatro opciones</b></summary>

**Respuesta correcta · C**

La reprotección invierte el sentido de replicación y prepara la posterior conmutación de retorno.

**Por qué se descartan las demás opciones**

- **A.** Sirve para validar un entorno de prueba y no establece la replicación inversa de producción.
- **B.** Las instancias originales podrían carecer de las escrituras realizadas en la región secundaria.
- **D.** La limpieza retira recursos de ensayo sin sincronizar los datos productivos.

Microsoft Learn · [Reprotección de VM](https://learn.microsoft.com/es-es/azure/site-recovery/azure-to-azure-how-to-reprotect) · [Conmutación y retorno](https://learn.microsoft.com/es-es/azure/site-recovery/azure-to-azure-tutorial-failover-failback) · [Simulacro de recuperación](https://learn.microsoft.com/es-es/azure/site-recovery/azure-to-azure-tutorial-dr-drill)

</details>
