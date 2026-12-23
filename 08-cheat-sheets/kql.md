<img src="../assets/titulos/mod-08-kql-header.svg" width="100%" alt="Módulo 08 · Cheat Sheet de KQL" />


> 🧭 **Navegación:** [🏠 Inicio](../README.md) · [⬅️ 08 · Cheat Sheet Azure CLI](./azure-cli.md)

Consultas Kusto (`KQL`) listas para pegar en **Azure Monitor → Logs** (requieren que el recurso envíe diagnósticos o logs al workspace de Log Analytics).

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

## 2. Disponibilidad de VMs (`Heartbeat`)

```kusto
Heartbeat
| where TimeGenerated > ago(1h)
| summarize LastHeartbeat = max(TimeGenerated) by Computer, OSType
| order by LastHeartbeat asc
```

## 3. Rendimiento de CPU y memoria (`Perf`)

```kusto
Perf
| where TimeGenerated > ago(1h)
| where ObjectName == "Processor" and CounterName == "% Processor Time"
| summarize AvgCPU = avg(CounterValue) by Computer, bin(TimeGenerated, 5m)
| render timechart
```

## 4. Métricas de plataforma (`AzureMetrics`)

```kusto
AzureMetrics
| where TimeGenerated > ago(6h)
| summarize AvgValue = avg(Average) by Resource, MetricName, bin(TimeGenerated, 15m)
| order by TimeGenerated desc
```

## 5. Alertas disparadas (`Alert`)

```kusto
Alert
| where TimeGenerated > ago(7d)
| summarize Total = count() by AlertName, AlertSeverity
| order by Total desc
```

---

⬅️ [08 · Cheat Sheet Azure CLI](./azure-cli.md) · 🏠 [Inicio](../README.md)
