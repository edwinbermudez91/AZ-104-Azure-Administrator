<img src="../assets/titulos/mod-08-kql-header.svg" width="100%" alt="Módulo 08 · Cheat Sheet de KQL" />


> 🧭 **Navegación:** [🏠 Inicio](../README.md) · [⬅️ 08 · Cheat Sheet Azure CLI](./azure-cli.md)

Usa estas consultas KQL en **Azure Monitor → Registros**. Primero selecciona el área de Log Analytics que recibe los datos. Consulta el [mapa M12](../05-monitoring-and-backup/temario.md#m12) para distinguir registros de plataforma y del sistema invitado.

Para consultar `AzureActivity`, exporta la actividad de la suscripción al área. Para `AzureMetrics`, exporta las métricas admitidas del recurso. Para los ejemplos de `Event`, `Syslog` y `Perf`, configura Azure Monitor Agent y una regla de recopilación (DCR) con el origen y el destino adecuados. Si la tabla no existe, revisa la recopilación antes de modificar el filtro de tiempo.

Microsoft Learn · [Configuración de diagnóstico](https://learn.microsoft.com/es-es/azure/azure-monitor/platform/diagnostic-settings) · [Registro de actividad](https://learn.microsoft.com/es-es/azure/azure-monitor/platform/activity-log) · [Reglas de recopilación](https://learn.microsoft.com/es-es/azure/azure-monitor/data-collection/data-collection-rule-overview) · [AzureMetrics](https://learn.microsoft.com/en-us/azure/azure-monitor/reference/tables/azuremetrics)

---

## 1. Actividad administrativa (`AzureActivity`)

```kusto
AzureActivity
| where TimeGenerated > ago(24h)
| summarize Total = count() by OperationNameValue, ActivityStatusValue
| order by Total desc
```

### Operaciones fallidas recientes
```kusto
AzureActivity
| where TimeGenerated > ago(24h) and ActivityStatusValue == "Failed"
| project TimeGenerated, Caller, ResourceGroup, OperationNameValue, Properties
| order by TimeGenerated desc
```

## 2. Última señal del agente (`Heartbeat`)

La consulta solo muestra equipos que informaron durante la última hora. Una señal reciente confirma la comunicación del agente. Para saber si responde la aplicación, comprueba también el servicio. [Referencia de Heartbeat](https://learn.microsoft.com/es-es/azure/azure-monitor/reference/tables/heartbeat)

```kusto
Heartbeat
| where TimeGenerated > ago(1h)
| summarize LastHeartbeat = max(TimeGenerated) by Computer, OSType
| order by LastHeartbeat asc
```

## 3. CPU de Windows por equipo (`Perf`)

Selecciona el contador total del procesador y envíalo al área de trabajo. Microsoft Learn · [Contadores de rendimiento](https://learn.microsoft.com/es-es/azure/azure-monitor/agents/data-collection-performance) · [Perf](https://learn.microsoft.com/es-es/azure/azure-monitor/reference/tables/perf)

```kusto
Perf
| where TimeGenerated > ago(1h)
| where ObjectName == "Processor" and CounterName == "% Processor Time" and InstanceName == "_Total"
| summarize AvgCPU = avg(CounterValue) by Computer, bin(TimeGenerated, 5m)
| render timechart
```

## 4. Métricas de plataforma (`AzureMetrics`)

```kusto
AzureMetrics
| where TimeGenerated > ago(6h)
| summarize AvgValue = avg(Average) by _ResourceId, MetricName, bin(TimeGenerated, 15m)
| order by TimeGenerated desc
```

## 5. Registros de alertas (`Alert`)

Ejecuta este ejemplo si el área recibe datos en la tabla [Alert](https://learn.microsoft.com/es-es/azure/azure-monitor/reference/tables/alert). Para consultar las alertas de Azure Monitor de un recurso, usa también la [vista Alertas](https://learn.microsoft.com/es-es/azure/azure-monitor/alerts/alerts-overview).

```kusto
Alert
| where TimeGenerated > ago(7d)
| summarize Total = count() by AlertSeverity, AlertState
| order by Total desc
```

## 6. Eventos de Windows por nivel (`Event`)

Selecciona el canal System en la regla. Agrupa primero por nivel para reconocer los valores recibidos antes de filtrar los errores. Microsoft Learn · [Eventos de Windows](https://learn.microsoft.com/es-es/azure/azure-monitor/agents/data-collection-windows-events) · [Event](https://learn.microsoft.com/es-es/azure/azure-monitor/reference/tables/event)

```kusto
Event
| where TimeGenerated > ago(24h) and EventLog =~ "System"
| summarize Total = count() by Computer, EventLevelName, EventID
| order by Total desc
```

## 7. Mensajes de Linux por origen y gravedad (`Syslog`)

Compara los orígenes y niveles de gravedad que llegan a la tabla con los que permite la DCR. Microsoft Learn · [Recopilar Syslog](https://learn.microsoft.com/es-es/azure/azure-monitor/agents/data-collection-syslog) · [Syslog](https://learn.microsoft.com/en-us/azure/azure-monitor/reference/tables/syslog)

```kusto
Syslog
| where TimeGenerated > ago(24h)
| summarize Total = count() by Computer, Facility, SeverityLevel
| order by Total desc
```

---

⬅️ [08 · Cheat Sheet Azure CLI](./azure-cli.md) · 🏠 [Inicio](../README.md)
