# KQL
Ejemplo para un workspace con Activity Log exportado:
```kusto
AzureActivity
| where TimeGenerated > ago(24h)
| summarize Total=count() by OperationNameValue
| order by Total desc
```
