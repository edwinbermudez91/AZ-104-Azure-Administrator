# 05 · Monitorización y Respaldo (10–15 % del examen AZ-104)

> 🧭 **Navegación:** [🏠 Inicio](../README.md) · [⬅️ 04 · Redes Virtuales](../04-virtual-networking/README.md) · [🧪 Lab 01](labs/lab-01/README.md) · [✅ Quiz 01](quizzes/quiz-01.md) · [🗓️ Mapas Días 22–26](mapas.md) · [06 · Proyecto Integrador ➡️](../06-capstone-project/README.md)

---

## 🎯 ¿Qué aprenderás en este módulo?

Desplegar servicios es solo la mitad del trabajo: un administrador de Azure debe saber **qué está pasando cuando algo falla** (Monitorización) y **cómo recuperar datos o servicios completos sin perder el negocio** (Backup y Site Recovery).

> 💡 **Analogía del hospital y los seguros:**
> - **Métricas** son los **signos vitales** en tiempo real (pulso/CPU al 90%).
> - **Activity Log** es la **bitácora de auditoría** (*¿quién borró o reinició qué?*).
> - **Log Analytics + KQL** es el **buscador histórico** de eventos detallados.
> - **Azure Backup** es la **copia de seguridad** de archivos/discos/VMs (recuperas datos pasados).
> - **Azure Site Recovery** es el **plan de evacuación** a otra región cuando cae el datacenter completo.

---

## 📖 Explicación Detallada Paso a Paso (Para Principiantes)

### Paso 1 · Los 3 Tipos de Datos en Azure Monitor
Cuando investigues un incidente, distingue siempre qué señal necesitas:
1. **Metrics (Métricas):** series numéricas ligeras tomadas cada minuto (ej. `% CPU`, `Bytes de red`). Ideales para gráficas rápidas y alertas casi en tiempo real.
2. **Activity Log (Registro de actividad):** guarda durante **90 días** eventos del plano de control (*¿quién creó, modificó o eliminó un recurso?*). Para guardarlo más tiempo, envíalo a un **Log Analytics Workspace** mediante **Diagnostic Settings**.
3. **Logs (Log Analytics Workspace):** almacena registros detallados de sistema operativo, aplicaciones y auditoría, que consultas con **KQL (Kusto Query Language)**.

### Paso 2 · Consultas Básicas con KQL (Kusto Query Language)
En **Log Analytics**, lees las consultas de arriba hacia abajo conectadas por `|` (*pipe*):

```kql
// Buscar los 20 errores más recientes en eventos de Azure Activity en las últimas 24 horas
AzureActivity
| where TimeGenerated > ago(24h)
| where ActivityStatusValue == "Failed"
| project TimeGenerated, Caller, OperationNameValue, ResourceGroup
| order by TimeGenerated desc
| take 20
```

*(Encuentra más ejemplos listos en el [Cheat Sheet de KQL](../08-cheat-sheets/kql.md)).*

### Paso 3 · Alertas y Action Groups (¿Qué detecta y a quién avisa?)
Una alerta en Azure Monitor tiene **2 piezas separadas**:
- **Alert Rule (Regla):** define el recurso objetivo, la condición (ej. `CPU > 85% durante 5 minutos`) y la severidad (`Sev 0` a `Sev 4`).
- **Action Group (Grupo de acciones):** define **qué hacer** cuando salta la alerta (enviar email, SMS, llamada, Webhook, Logic App o Azure Function). Puedes reutilizar un mismo Action Group en decenas de alertas.

### Paso 4 · Azure Backup (Recovery Services Vault)
**Azure Backup** protege VMs, discos, Azure Files y bases de datos guardando **puntos de recuperación** en un **Recovery Services Vault** (con redundancia LRS, ZRS o GRS):
- **RPO (Recovery Point Objective):** ¿cuántos datos puedes permitirte perder en tiempo? (ej. copia diaria = RPO 24h).
- **RTO (Recovery Time Objective):** ¿cuánto tiempo máximo puede estar caído el servicio mientras restauras?
- **Soft Delete en Backup:** protege las copias de seguridad contra borrado malicioso (ransomware) manteniéndolas 14 días extra incluso si alguien borra el backup.

### Paso 5 · Azure Site Recovery (ASR — Continuidad de Negocio)
Si cae una **región entera**, **Azure Backup** restaura datos pero puede tardar; **Azure Site Recovery** replica continuamente tus VMs hacia una región secundaria para hacer **failover** y levantar el servicio en minutos (**RPO y RTO muy bajos**).
- **Test Failover:** prueba el plan de desastre en una red aislada **sin afectar producción**.

---

## ⚠️ Errores Típicos de Principiante
1. **Confundir `Azure Backup` con `Azure Site Recovery`:** si necesitas recuperar un archivo borrado hace 10 días → **Backup**; si necesitas seguir operando en otra región ante un desastre → **Site Recovery**.
2. **Olvidar configurar `Diagnostic Settings`:** el *Activity Log* solo retiene 90 días por defecto y los recursos no envían sus métricas/logs detallados a Log Analytics automáticamente hasta activar Diagnostic Settings.
3. **Intentar borrar un Recovery Services Vault con backups activos o Soft Delete encendido:** primero debes detener protecciones y deshabilitar/purgar elementos protegidos.

---

## 🧪 Práctica y Recursos del Módulo
- 🛠️ **Laboratorios guiados (3 prácticas paso a paso):**
  1. [Lab 01 — Log Analytics Workspace y Activity Log](labs/lab-01/README.md)
  2. [Lab 02 — Action Group, Regla de Alerta y Consulta KQL](labs/lab-02/README.md)
  3. [Lab 03 — Azure Backup con Recovery Services Vault](labs/lab-03/README.md)
- ✅ **Autoevaluación:** [Quiz 01 — Monitorización y respaldo](quizzes/quiz-01.md)
- 🗓️ **Tarjetas de 28 días:** [Mapas de teoría (Días 22 a 26)](mapas.md) · [Calendario completo](../00-getting-started/mapas-mentales.md#calendario)
- 💻 **Comandos rápidos:** [Cheat Sheet KQL](../08-cheat-sheets/kql.md) · [Cheat Sheet Azure CLI](../08-cheat-sheets/azure-cli.md)
- 📚 **Microsoft Learn:** [Azure Monitor](https://learn.microsoft.com/es-es/azure/azure-monitor/overview) · [Azure Backup](https://learn.microsoft.com/es-es/azure/backup/backup-overview) · [Azure Site Recovery](https://learn.microsoft.com/es-es/azure/site-recovery/site-recovery-overview)

---

## 🧠 Mapa Mental del Módulo 05

```mermaid
mindmap
  root((05 · Monitorización y Respaldo))
    Azure Monitor
      Métricas · Valores numéricos en tiempo real
      Activity Log · 90 días plano de control
      Diagnostic Settings · Envío a Log Analytics
      Log Analytics · Consultas KQL con pipes
    Alertas y Respuesta
      Alert Rule · Condición y Severidad
      Action Group · Email · SMS · Webhook · Automatización
    Azure Backup
      Recovery Services Vault
      Políticas de retención y Soft Delete
      Restauración de archivos o VMs completas
    Continuidad DR
      Azure Site Recovery ASR
      Replicación continua entre regiones
      Test Failover sin afectar producción
```

---

## 🎧 Estudio Interactivo con NotebookLM (`notellm`)

1. Abre [**NotebookLM**](https://notebooklm.google.com/) y carga `05-monitoring-and-backup/README.md`, `05-monitoring-and-backup/mapas.md` y [`08-cheat-sheets/kql.md`](../08-cheat-sheets/kql.md).
2. Genera el **Mapa mental** y el **Resumen de audio** para repasar antes de tus simulacros.
3. Usa este prompt interactivo en NotebookLM:

```text
Actúa como instructor de AZ-104. Con base en mis fuentes del Módulo 05 (Monitorización y Respaldo):
1. Explícame la diferencia práctica entre Metrics, Activity Log y Log Analytics (KQL), y entre Azure Backup vs Azure Site Recovery (RPO/RTO).
2. Hazme 4 preguntas tipo examen donde deba elegir la consulta KQL correcta, configurar un Action Group o decidir entre Backup y Site Recovery.
```

---

<div align="center">

[⬅️ 04 · Redes Virtuales](../04-virtual-networking/README.md) · [🏠 Inicio](../README.md) · [06 · Proyecto Integrador ➡️](../06-capstone-project/README.md)

</div>
