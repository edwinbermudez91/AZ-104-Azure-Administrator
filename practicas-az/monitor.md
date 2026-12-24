# Seguir un evento desde el origen hasta una alerta

[Prácticas y requisitos](README.md) · [Repasar M12](../05-monitoring-and-backup/temario.md#m12) · [Preguntas de examen](../05-monitoring-and-backup/temario.md#casos-m12) · [Limpieza](README.md#limpieza)

**Día 22–24** · Seguir un evento desde Windows, Linux y App Service hasta su tabla de destino.

**Recorrido** · `windows 10.81.2.5` y `linux 10.81.1.4` → Azure Monitor Agent y reglas DCR → `Event` y `Syslog`. App Service → configuración de diagnóstico → `AppServiceHTTPLogs`. La plantilla crea las VM, una aplicación web de prueba y un área de Log Analytics.

Para resolver el caso sin desplegar, ejecuta `./practicas-az/Practica.ps1 monitor` o lee el esquema. Para la práctica en Azure, usa `$practica = 'monitor'` en la [guía de preparación](README.md#preparar-azure) y completa la [creación del entorno](README.md#crear-una-práctica).

## Configuración y comprobación

1. **Día 22.** En Azure Monitor crea una regla de recopilación para Windows y otra para Linux. Asócialas a las VM correspondientes y usa `$lab.Area` como destino. Comprueba que Azure Monitor Agent esté instalado y la asociación se haya aplicado. Para Windows selecciona advertencias de `Application`. Para Linux selecciona el origen `user` (Facility) con nivel mínimo `Warning`.
2. En la aplicación web abre **Configuración de diagnóstico**, selecciona `AppServiceHTTPLogs` y envía los registros a la misma área en tablas específicas del recurso. Comprueba el registro del servidor web. Espera a que la configuración se aplique.
3. Desde la misma sesión de PowerShell usa [Probar-Linux](README.md#ejecutar-comprobaciones-en-linux) y genera estas tres señales. La ruta de prueba puede devolver un 404 intencionado.

```powershell
Probar-Linux linux 'logger -p user.warning -t aula "prueba-az104-linux"'
$evento = 'eventcreate /T WARNING /ID 104 /L APPLICATION /SO AulaAZ104 /D "prueba-az104-win"'
$resultado = Invoke-AzVMRunCommand -ResourceGroupName $grupo -VMName windows -CommandId RunPowerShellScript -ScriptString $evento
$resultado.Value.Message
Invoke-WebRequest -Uri "$($lab.Web)/prueba-az104-web" -SkipHttpErrorCheck | Select-Object StatusCode
```

4. **Día 23.** En **Log Analytics → Registros**, ejecuta cada consulta por separado. Si falta una tabla, confirma el origen, el destino y el tiempo de ingesta antes de repetir el evento. La primera consulta solo comprueba la señal de los agentes.

```kusto
Heartbeat
| where TimeGenerated > ago(1h)
| summarize UltimaSenal = max(TimeGenerated) by Computer, OSType
```

```kusto
Event
| where TimeGenerated > ago(1h) and EventLog =~ "Application"
| where EventID == 104 and Source =~ "AulaAZ104"
| project TimeGenerated, Computer, EventLevelName, RenderedDescription
```

```kusto
Syslog
| where TimeGenerated > ago(1h) and SyslogMessage contains "prueba-az104-linux"
| project TimeGenerated, Computer, Facility, SeverityLevel, SyslogMessage
```

```kusto
AppServiceHTTPLogs
| where TimeGenerated > ago(1h) and CsUriStem == "/prueba-az104-web"
| project TimeGenerated, CsUriStem, ScStatus
```

5. **Día 24.** Crea una alerta de métrica sobre la aplicación. Usa la suma de `Requests` superior a cero en cinco minutos y un grupo de acciones de prueba con tu propio correo. Crea ambos en el grupo del laboratorio. Genera otra solicitud, comprueba el historial de la alerta y distingue la evaluación del envío de correo. La métrica incluye las demás solicitudes de la aplicación. Para identificar la ruta usa la última consulta.

Si distribuyes el estudio en tres días, realiza el despliegue y las pruebas juntos. Guarda solo resultados sin identificadores sensibles, [retira el grupo](README.md#limpieza) y utiliza esas evidencias para los repasos posteriores.

**Resultado esperado** · Aparecen las dos marcas de prueba y una petición HTTP identificable.

<details>
<summary><img src="../assets/botones/pill-desplegar.svg" height="20" align="absmiddle" alt="Desplegar" /> &nbsp;<b><b>Diagnóstico · Si aparece Heartbeat para las dos VM, ¿por qué puede faltar la solicitud web?</b></b></summary>

Heartbeat confirma que los agentes se comunican con el área. La aplicación utiliza otra vía. Revisa su configuración de diagnóstico, la categoría HTTP, el modo de tabla y el área de destino. La regla DCR de Windows no recopila las solicitudes de App Service.

</details>

[Retirar los recursos de esta práctica](README.md#limpieza)

Microsoft Learn · [Agentes](https://learn.microsoft.com/es-es/azure/azure-monitor/agents/azure-monitor-agent-manage) · [Reglas de recopilación](https://learn.microsoft.com/en-us/azure/azure-monitor/data-collection/data-collection-rule-create-edit) · [Windows](https://learn.microsoft.com/es-es/azure/azure-monitor/agents/data-collection-windows-events) · [Linux](https://learn.microsoft.com/es-es/azure/azure-monitor/agents/data-collection-syslog) · [Registros de App Service](https://learn.microsoft.com/en-us/azure/azure-monitor/reference/supported-logs/microsoft-web-sites-logs) · [Tabla HTTP](https://learn.microsoft.com/es-es/azure/azure-monitor/reference/tables/appservicehttplogs) · [Alertas](https://learn.microsoft.com/es-es/azure/azure-monitor/alerts/alerts-create-metric-alert-rule)
