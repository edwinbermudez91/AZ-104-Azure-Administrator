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

Microsoft Learn · [Insights de Storage](https://learn.microsoft.com/es-es/azure/azure-monitor/insights/storage-insights-overview) · [Insights de red](https://learn.microsoft.com/es-es/azure/network-watcher/network-insights-overview) · [Azure Monitor](https://learn.microsoft.com/es-es/azure/azure-monitor/fundamentals/overview) · [Registro de actividad](https://learn.microsoft.com/es-es/azure/azure-monitor/platform/activity-log) · [Configuración de diagnóstico](https://learn.microsoft.com/es-es/azure/azure-monitor/platform/diagnostic-settings) · [Supervisión de VM](https://learn.microsoft.com/es-es/azure/azure-monitor/vm/vminsights-overview)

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

Microsoft Learn · [Alertas](https://learn.microsoft.com/es-es/azure/azure-monitor/alerts/alerts-overview) · [Reglas de procesamiento](https://learn.microsoft.com/es-es/azure/azure-monitor/alerts/alerts-processing-rules)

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

Microsoft Learn · [Alertas de Backup](https://learn.microsoft.com/es-es/azure/backup/backup-azure-monitoring-built-in-monitor) · [Azure Backup](https://learn.microsoft.com/es-es/azure/backup/backup-overview) · [Almacén de Recovery Services](https://learn.microsoft.com/es-es/azure/backup/backup-azure-recovery-services-vault-overview) · [Almacén de Backup](https://learn.microsoft.com/es-es/azure/backup/backup-vault-overview) · [Informes de Backup](https://learn.microsoft.com/es-es/azure/backup/configure-reports)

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

Microsoft Learn · [Site Recovery](https://learn.microsoft.com/es-es/azure/site-recovery/site-recovery-overview) · [Azure Backup](https://learn.microsoft.com/es-es/azure/backup/backup-overview)
