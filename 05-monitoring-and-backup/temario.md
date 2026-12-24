# Supervisión y protección de datos · Mapas del temario

[Comparación con las diapositivas](../00-getting-started/temario.md) · [Resumen del área](README.md) · [Mapas diarios](mapas.md)

[M10 · Copias de seguridad y recuperación](#m10) · [Dos preguntas](#casos-m10)

[M12 · Recopilación, consultas y alertas](#m12) · [Dos preguntas](#casos-m12)

Elige una respuesta por caso antes de desplegar la solución. Los ejercicios son originales y las referencias técnicas proceden de Microsoft Learn.

## M10

### Copias de seguridad y recuperación

[Día 25](mapas.md#día-25) · [Día 26](mapas.md#día-26) · [Abrir SVG](../assets/mapas/temario-10.svg) · [Practicar](#casos-m10)

**Alguien sobrescribe una carpeta en un servidor local y el mismo día se interrumpe una región. ¿Qué se recupera en cada incidente?**

**Elegir la protección.** Para administrar copias y recuperación desde el portal, busca Resiliency in Azure. En la presentación esta función aparece en Backup Center. Para archivos, carpetas o estado del sistema de un Windows local compatible, instala el agente Microsoft Azure Recovery Services (MARS) y regístralo en un almacén de Recovery Services. Conserva la frase de contraseña para poder recuperar en otro equipo. Para proteger cargas locales compatibles mediante un servidor intermedio, compara Azure Backup Server (MABS) y System Center Data Protection Manager (DPM). El servidor puede enviar las copias a Azure mediante MARS.

**Restaurar una VM de Azure.** La protección de VM mediante extensión permite recuperar la máquina desde un punto anterior. Crea una VM nueva para probar en paralelo, restaura discos si debes montar una configuración distinta o reemplaza los discos de la VM existente cuando proceda. Valida el arranque, los datos y la aplicación antes de sustituir el entorno de producción.

**Borrado y continuidad.** La eliminación temporal conserva copias eliminadas durante 14 días de forma predeterminada. La retención mejorada es configurable de 14 a 180 días para cargas compatibles. Distingue ese plazo de la retención de puntos de la directiva. Para reanudar el servicio en otra ubicación con Site Recovery, prepara replicación, red de destino, prueba de conmutación y retorno.

![Mapa mental M10 · Copias de seguridad y recuperación](../assets/mapas/temario-10.svg)

<!-- repaso:s10 -->

| Incidente | Herramienta | Primer objetivo |
| --- | --- | --- |
| Se sobrescribe un dato | Azure Backup | Recuperar una versión anterior |
| Se borra una copia | Eliminación temporal | Recuperar el elemento retenido |
| Falla una región | Azure Site Recovery | Conmutar al entorno preparado |
| Se prueba una copia | Restaurar VM nueva | Validar sin sustituir la original |

> [!TIP]
> Distingue el objeto perdido. Si borraron un archivo, busca un punto de recuperación. Si borraron la copia, comprueba la eliminación temporal.

**Microsoft Learn**

- Administración · [Transición de Backup Center](https://learn.microsoft.com/es-es/azure/backup/backup-center-overview) · [Resiliencia en Azure](https://learn.microsoft.com/es-es/azure/resiliency/resiliency-overview) · [Arquitectura de Backup](https://learn.microsoft.com/es-es/azure/backup/backup-architecture)
- Protección local · [Agente MARS](https://learn.microsoft.com/es-es/azure/backup/backup-support-matrix-mars-agent) · [Recuperación con MARS](https://learn.microsoft.com/en-us/azure/backup/backup-azure-restore-windows-server)
- Restauración y continuidad · [Restauración de VM](https://learn.microsoft.com/es-es/azure/backup/backup-azure-arm-restore-vms) · [Eliminación temporal](https://learn.microsoft.com/es-es/azure/backup/backup-azure-security-feature-cloud) · [Site Recovery](https://learn.microsoft.com/es-es/azure/site-recovery/site-recovery-overview)

### Casos M10

**Caso 1 · Servidor de una sucursal**

Una sucursal quiere copiar carpetas seleccionadas de un servidor Windows local compatible directamente a Azure. No dispone de otro servidor ni necesita replicar el sistema. ¿Qué instalas?

- **A.** La extensión de copia de VM de Azure
- **B.** Un servidor MABS dedicado
- **C.** El agente MARS en el servidor Windows
- **D.** El servicio de movilidad de Site Recovery

<details>
<summary><img src="../assets/botones/pill-desplegar.svg" height="20" align="absmiddle" alt="Desplegar" /> &nbsp;<b>Ver respuesta y explicación de las cuatro opciones</b></summary>

**Respuesta correcta · C**

Permite seleccionar carpetas y enviarlas directamente al almacén de Recovery Services.

**Por qué se descartan las demás opciones**

- **A.** Protege una máquina virtual de Azure y el equipo está en la sucursal.
- **B.** Introduce la infraestructura intermedia que el caso excluye.
- **D.** Su objetivo es la replicación para recuperación ante desastres y no la copia selectiva pedida.

Microsoft Learn · [Arquitectura de Backup](https://learn.microsoft.com/es-es/azure/backup/backup-architecture) · [Agente MARS](https://learn.microsoft.com/es-es/azure/backup/backup-support-matrix-mars-agent) · [Site Recovery](https://learn.microsoft.com/es-es/azure/site-recovery/site-recovery-overview)

</details>

**Caso 2 · Auditoría en paralelo**

Debes arrancar una copia de ayer de una VM de Azure compatible en una red aislada. La VM actual debe seguir funcionando y quieres evitar el montaje manual de discos. ¿Qué opción de restauración eliges?

- **A.** Reemplazar los discos de la VM actual
- **B.** Restaurar únicamente los discos
- **C.** Deshacer la eliminación del elemento protegido
- **D.** Crear una VM nueva desde el punto elegido

<details>
<summary><img src="../assets/botones/pill-desplegar.svg" height="20" align="absmiddle" alt="Desplegar" /> &nbsp;<b>Ver respuesta y explicación de las cuatro opciones</b></summary>

**Respuesta correcta · D**

Permite seleccionar la red de prueba y conservar la máquina original.

**Por qué se descartan las demás opciones**

- **A.** Alteraría el sistema que debe permanecer en producción.
- **B.** Habría que preparar una máquina que use esos discos.
- **C.** Recupera un elemento borrado y no crea una VM ejecutable de ayer.

Microsoft Learn · [Restauración de VM](https://learn.microsoft.com/es-es/azure/backup/backup-azure-arm-restore-vms) · [Eliminación temporal](https://learn.microsoft.com/es-es/azure/backup/backup-azure-security-feature-cloud) · [Site Recovery](https://learn.microsoft.com/es-es/azure/site-recovery/site-recovery-overview)

</details>

[Volver a M10](#m10) · [Todas las presentaciones](../00-getting-started/temario.md) · [Más casos](../07-practice-exams/README.md#preguntas-por-mapa)

---

## M12

### Recopilación, consultas y alertas

[Día 22](mapas.md#día-22) · [Día 23](mapas.md#día-23) · [Día 24](mapas.md#día-24) · [Abrir SVG](../assets/mapas/temario-12.svg) · [Practicar](#casos-m12)

**Práctica guiada** · [Supervisión de VM y web](../practicas-az/monitor.md)

**Una VM envía señales del agente pero faltan errores del sistema. ¿Qué dato esperabas, quién lo recoge y en qué tabla lo buscarías?**

**Plataforma.** Las métricas son series numéricas. El registro de actividad recoge operaciones y eventos de Azure. Administrative identifica acciones de administración, Policy refleja evaluaciones de directivas, ServiceHealth informa sobre incidencias del servicio y ResourceHealth sobre el estado de un recurso. Envía el registro de actividad de la suscripción al área de Log Analytics para consultar AzureActivity. Para registros de recursos configura los diagnósticos en el recurso correspondiente. Por ejemplo, para investigar solicitudes web envía la categoría HTTP de App Service al área y consulta `AppServiceHTTPLogs` por ruta y código de estado.

**Sistema invitado.** Usa Azure Monitor Agent (AMA) y asocia una regla de recopilación de datos (DCR) que seleccione origen, filtros y destino. Comprueba el área de trabajo, el intervalo y la tabla antes de cambiar la consulta. Heartbeat indica comunicación reciente del agente. Para confirmar la salud de una aplicación se necesita otra señal, como el resultado de una solicitud a la aplicación. Prueba las [consultas de eventos, Syslog y rendimiento](../08-cheat-sheets/kql.md).

**Aviso.** Define ámbito, señal, condición, frecuencia y gravedad. Vincula un grupo de acciones para notificar o automatizar. Una regla de procesamiento puede suprimir las notificaciones durante un mantenimiento aunque la alerta se active. Comprueba el historial de alertas antes de cambiar el umbral.

![Mapa mental M12 · Recopilación, consultas y alertas](../assets/mapas/temario-12.svg)

<!-- repaso:s12 -->

| Pregunta | Tabla en Log Analytics | Requisito de recopilación |
| --- | --- | --- |
| ¿Quién cambió la VM? | AzureActivity | Exportar actividad de la suscripción |
| ¿Informa el agente? | Heartbeat | Agente conectado al área |
| ¿Qué registró Windows? | Event | DCR de eventos de Windows |
| ¿Qué registró Linux? | Syslog | DCR con origen y gravedad |
| ¿Qué URL se pidió? | AppServiceHTTPLogs | Diagnóstico HTTP de App Service |
| ¿Hay presión de CPU? | Perf | Contadores enviados al área |

> [!TIP]
> Si ves Heartbeat pero falta un evento, revisa la asociación de la DCR, los filtros de origen, el destino y el intervalo de consulta.

**Microsoft Learn**

- Plataforma · [Categorías de actividad](https://learn.microsoft.com/es-es/azure/azure-monitor/platform/activity-log-schema) · [Configuración de diagnóstico](https://learn.microsoft.com/es-es/azure/azure-monitor/platform/diagnostic-settings) · [Registro de actividad](https://learn.microsoft.com/es-es/azure/azure-monitor/platform/activity-log) · [Áreas de trabajo](https://learn.microsoft.com/es-es/azure/azure-monitor/logs/log-analytics-workspace-overview)
- Sistema invitado · [Azure Monitor Agent](https://learn.microsoft.com/es-es/azure/azure-monitor/agents/azure-monitor-agent-overview) · [Migración a AMA](https://learn.microsoft.com/es-es/azure/azure-monitor/agents/azure-monitor-agent-migration) · [Reglas de recopilación](https://learn.microsoft.com/es-es/azure/azure-monitor/data-collection/data-collection-rule-overview) · [Eventos de Windows](https://learn.microsoft.com/es-es/azure/azure-monitor/agents/data-collection-windows-events) · [Recopilar Syslog](https://learn.microsoft.com/es-es/azure/azure-monitor/agents/data-collection-syslog) · [Contadores de rendimiento](https://learn.microsoft.com/es-es/azure/azure-monitor/agents/data-collection-performance)
- Tablas · [Heartbeat](https://learn.microsoft.com/es-es/azure/azure-monitor/reference/tables/heartbeat) · [Event](https://learn.microsoft.com/es-es/azure/azure-monitor/reference/tables/event) · [Syslog](https://learn.microsoft.com/en-us/azure/azure-monitor/reference/tables/syslog) · [Perf](https://learn.microsoft.com/es-es/azure/azure-monitor/reference/tables/perf) · [AppServiceHTTPLogs](https://learn.microsoft.com/es-es/azure/azure-monitor/reference/tables/appservicehttplogs)
- Alertas · [Alertas](https://learn.microsoft.com/es-es/azure/azure-monitor/alerts/alerts-overview) · [Procesamiento de alertas](https://learn.microsoft.com/es-es/azure/azure-monitor/alerts/alerts-processing-rules) · [Grupos de acciones](https://learn.microsoft.com/es-es/azure/azure-monitor/alerts/action-groups)

### Casos M12

**Caso 1 · Hay señal del agente pero faltan eventos**

La VM Windows aparece en Heartbeat. Su única DCR recoge contadores de CPU. El registro local System contiene errores recientes que deben consultarse en Event. ¿Qué cambio permite recoger los próximos errores?

- **A.** Ampliar la ventana de la consulta a siete días
- **B.** Agregar a la DCR los errores de System y enviarlos al área consultada
- **C.** Exportar el registro de actividad de la suscripción
- **D.** Crear una alerta sobre Heartbeat

<details>
<summary><img src="../assets/botones/pill-desplegar.svg" height="20" align="absmiddle" alt="Desplegar" /> &nbsp;<b>Ver respuesta y explicación de las cuatro opciones</b></summary>

**Respuesta correcta · B**

Selecciona el canal, el nivel y el destino necesarios para los eventos posteriores.

**Por qué se descartan las demás opciones**

- **A.** Consultar más tiempo no incorpora una fuente que falta.
- **C.** Recoge operaciones de Azure y no los errores locales de Windows.
- **D.** Detecta cambios en la comunicación del agente sin recopilar eventos del sistema.

Microsoft Learn · [Azure Monitor Agent](https://learn.microsoft.com/es-es/azure/azure-monitor/agents/azure-monitor-agent-overview) · [Reglas de recopilación](https://learn.microsoft.com/es-es/azure/azure-monitor/data-collection/data-collection-rule-overview) · [Eventos de Windows](https://learn.microsoft.com/es-es/azure/azure-monitor/agents/data-collection-windows-events) · [Event](https://learn.microsoft.com/es-es/azure/azure-monitor/reference/tables/event) · [Heartbeat](https://learn.microsoft.com/es-es/azure/azure-monitor/reference/tables/heartbeat)

</details>

**Caso 2 · Incidencia del proveedor**

Una suscripción debe avisar cuando Microsoft publique un incidente de servicio que afecte a una región utilizada por la empresa. ¿Qué categoría del registro de actividad corresponde a esta señal?

- **A.** ServiceHealth
- **B.** ResourceHealth
- **C.** Administrative
- **D.** Policy

<details>
<summary><img src="../assets/botones/pill-desplegar.svg" height="20" align="absmiddle" alt="Desplegar" /> &nbsp;<b>Ver respuesta y explicación de las cuatro opciones</b></summary>

**Respuesta correcta · A**

Incluye avisos de incidentes del servicio de Azure que pueden afectar a la suscripción.

**Por qué se descartan las demás opciones**

- **B.** Describe el estado de recursos individuales y sus cambios de disponibilidad.
- **C.** Registra operaciones de administración, como crear o modificar recursos.
- **D.** Se relaciona con la evaluación de directivas sobre los recursos.

Microsoft Learn · [Categorías de actividad](https://learn.microsoft.com/es-es/azure/azure-monitor/platform/activity-log-schema) · [Registro de actividad](https://learn.microsoft.com/es-es/azure/azure-monitor/platform/activity-log) · [Alertas](https://learn.microsoft.com/es-es/azure/azure-monitor/alerts/alerts-overview)

</details>

[Volver a M12](#m12) · [Todas las presentaciones](../00-getting-started/temario.md) · [Más casos](../07-practice-exams/README.md#preguntas-por-mapa)
