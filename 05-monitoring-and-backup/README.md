<img src="../assets/titulos/mod-05-header.svg" width="100%" alt="Módulo 05 · Monitorización y Respaldo" />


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
1. **Métricas** son series numéricas, como porcentaje de CPU o bytes de red. Comprueba el intervalo disponible y la agregación elegida.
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

### Paso 4 · Azure Backup y elección del almacén
Azure Backup usa un **almacén de Recovery Services** para las VM de Azure y Azure Files. Para la protección independiente de discos administrados y de blobs compatibles, usa un **almacén de Backup**.
- **RPO (Recovery Point Objective)** expresa cuánta pérdida de datos se considera aceptable en unidades de tiempo. Verifica la frecuencia de las copias y cuándo se completó la última.
- **RTO (Recovery Time Objective):** ¿cuánto tiempo máximo puede estar caído el servicio mientras restauras?
- La [eliminación temporal de Azure Backup](https://learn.microsoft.com/es-es/azure/backup/backup-azure-security-feature-cloud) conserva las copias eliminadas durante 14 días de forma predeterminada. Puedes configurar el periodo entre 14 y 180 días.

### Paso 5 · Azure Site Recovery (ASR — Continuidad de Negocio)
Azure Site Recovery replica las cargas protegidas y permite conmutar a la región de destino. Mide el tiempo de recuperación y la antigüedad del punto utilizado en un simulacro para comprobar si cumples el RTO y el RPO.
- **Test Failover:** prueba el plan de desastre en una red aislada **sin afectar producción**.

---

## ⚠️ Errores Típicos de Principiante
1. **Confundir `Azure Backup` con `Azure Site Recovery`:** si necesitas recuperar un archivo borrado hace 10 días → **Backup**; si necesitas seguir operando en otra región ante un desastre → **Site Recovery**.
2. **Olvidar configurar `Diagnostic Settings`:** el *Activity Log* solo retiene 90 días por defecto y los recursos no envían sus métricas/logs detallados a Log Analytics automáticamente hasta activar Diagnostic Settings.
3. **Confundir retención con eliminación temporal.** La primera determina cuánto se mantienen los puntos de recuperación. La segunda da un plazo adicional para recuperar copias eliminadas.

---

## 🧪 Práctica y Recursos del Módulo
- 🛠️ **Laboratorios guiados (3 prácticas paso a paso):**
  1. [Lab 01 — Log Analytics Workspace y Activity Log](labs/lab-01/README.md)
  2. [Lab 02 — Action Group, Regla de Alerta y Consulta KQL](labs/lab-02/README.md)
  3. [Lab 03 — Azure Backup con Recovery Services Vault](labs/lab-03/README.md)
- ✅ **Autoevaluación:** [Quiz 01 — Monitorización y respaldo](quizzes/quiz-01.md)
- 🗓️ **Tarjetas de 28 días:** [Mapas de teoría (Días 22 a 26)](mapas.md) · [Calendario completo](../00-getting-started/mapas-mentales.md#calendario)
- **Mapas por presentación** · [M10 · Copias de seguridad y recuperación](temario.md#m10) · [M12 · Recopilación, consultas y alertas](temario.md#m12)
- **Prácticas con PowerShell 7** · [Supervisión de VM y web](../practicas-az/monitor.md)
- 💻 **Comandos rápidos:** [Cheat Sheet KQL](../08-cheat-sheets/kql.md) · [Cheat Sheet Azure CLI](../08-cheat-sheets/azure-cli.md)
- 📚 **Microsoft Learn:** [Azure Monitor](https://learn.microsoft.com/es-es/azure/azure-monitor/overview) · [Azure Backup](https://learn.microsoft.com/es-es/azure/backup/backup-overview) · [Azure Site Recovery](https://learn.microsoft.com/es-es/azure/site-recovery/site-recovery-overview)

---

## 🧠 Mapa mental del módulo 05

![Mapa mental de Monitorización y respaldo](../assets/mapas/modulo-05.svg)

[Abrir el mapa a tamaño completo](../assets/mapas/modulo-05.svg) · [Resolver las dos preguntas del módulo](#preguntas-az-104-del-módulo-05) · [Consultar el calendario](../00-getting-started/mapas-mentales.md#calendario)

<!-- repaso:m05 -->
### Cómo se relacionan los componentes

Azure Monitor reúne señales de los recursos. Una regla interpreta la señal y un grupo de acciones define cómo responder. En recuperación, el **RPO** indica cuántos datos se acepta perder, expresado en tiempo. El **RTO** indica cuánto tiempo puede permanecer interrumpido el servicio. Son objetivos que debes validar con pruebas.

| Objetivo | Componente | Pregunta decisiva |
| --- | --- | --- |
| Investigar | Azure Monitor y Log Analytics | ¿Qué ocurrió y en qué momento? |
| Avisar | Alerta y grupo de acciones | ¿Qué condición exige actuar? |
| Recuperar datos | Azure Backup | ¿A qué estado hay que volver? |
| Continuar el servicio | Azure Site Recovery | ¿Dónde se ejecutará la aplicación? |

> [!TIP]
> Si se toleran 15 minutos de pérdida de datos y dos horas de interrupción, el RPO es de 15 minutos y el RTO de dos horas.

Microsoft Learn · [Objetivos de recuperación](https://learn.microsoft.com/es-es/azure/reliability/disaster-recovery-overview) · [Alertas](https://learn.microsoft.com/es-es/azure/azure-monitor/alerts/alerts-overview) · [Site Recovery](https://learn.microsoft.com/es-es/azure/site-recovery/site-recovery-overview)

**¿Qué usarías para recuperar un archivo borrado? ¿Y para reanudar el servicio en otra región?** Intenta responder de memoria. Después abre el mapa del tema o resuelve el caso para comprobar tu respuesta con Microsoft Learn.

### Preguntas AZ-104 del módulo 05

Elige una sola opción en cada caso antes de desplegar la respuesta.

**Caso 1 · Objetivos de recuperación**

Una aplicación admite perder como máximo los últimos 20 minutos de cambios. El servicio debe volver a estar disponible antes de que transcurran 90 minutos desde la interrupción. ¿Cómo registras los objetivos?

- **A.** RPO de 90 minutos y RTO de 20 minutos
- **B.** RPO de 20 minutos y RTO de 110 minutos
- **C.** RPO de 70 minutos y RTO de 90 minutos
- **D.** RPO de 20 minutos y RTO de 90 minutos

<details>
<summary><img src="../assets/botones/pill-desplegar.svg" height="20" align="absmiddle" alt="Desplegar" /> &nbsp;<b>Ver respuesta y explicación de las cuatro opciones</b></summary>

**Respuesta correcta · D**

El RPO limita la pérdida de datos expresada en tiempo y el RTO limita la duración de la interrupción.

**Por qué se descartan las demás opciones**

- **A.** Invierte el tiempo de pérdida de datos con el de recuperación del servicio.
- **B.** Suma los dos intervalos. El límite de interrupción se mide desde el incidente.
- **C.** Restar la pérdida admisible al tiempo de recuperación no define la antigüedad aceptable de los datos.

Microsoft Learn · [Objetivos de recuperación](https://learn.microsoft.com/es-es/azure/reliability/disaster-recovery-overview) · [Azure Site Recovery](https://learn.microsoft.com/es-es/azure/site-recovery/site-recovery-overview)

</details>

**Caso 2 · Cambio administrativo y recuperación**

Una VM protegida con Azure Backup sufrió un cambio de tamaño ayer. Hoy un usuario borró un archivo dentro del sistema operativo. Necesitas identificar al autor del cambio de tamaño y recuperar el archivo desde una copia válida. ¿Qué combinación eliges?

- **A.** Métrica de CPU y conmutación regional
- **B.** Registro de actividad y restauración de archivos de Azure Backup
- **C.** Registro de actividad y reinicio de la VM
- **D.** Informe de copias y restauración de archivos

<details>
<summary><img src="../assets/botones/pill-desplegar.svg" height="20" align="absmiddle" alt="Desplegar" /> &nbsp;<b>Ver respuesta y explicación de las cuatro opciones</b></summary>

**Respuesta correcta · B**

El cambio de tamaño es una operación de administración. El punto de recuperación anterior permite recuperar el archivo compatible.

**Por qué se descartan las demás opciones**

- **A.** La métrica no identifica al autor de la operación y la conmutación no selecciona un archivo de una copia.
- **C.** La investigación del cambio es correcta, pero reiniciar no recupera el archivo borrado.
- **D.** El informe muestra el estado de protección. No es el registro de quién modificó el tamaño de la VM.

Microsoft Learn · [Azure Backup](https://learn.microsoft.com/es-es/azure/backup/backup-overview) · [Azure Site Recovery](https://learn.microsoft.com/es-es/azure/site-recovery/site-recovery-overview) · [Registro de actividad](https://learn.microsoft.com/es-es/azure/azure-monitor/platform/activity-log) · [Copias de máquinas virtuales](https://learn.microsoft.com/es-es/azure/backup/backup-azure-vms-introduction) · [Recuperación de archivos](https://learn.microsoft.com/es-es/azure/backup/backup-azure-restore-files-from-vm)

</details>

| Día | Mapa mental | Práctica |
| --- | --- | --- |
| 22 | [Métricas, actividad y registros](../assets/mapas/dia-22.svg) | [Caso guiado](mapas.md#día-22) · [Preguntas AZ-104](mapas.md#preguntas-az-104-del-día-22) |
| 23 | [Consultas KQL en Log Analytics](../assets/mapas/dia-23.svg) | [Caso guiado](mapas.md#día-23) · [Preguntas AZ-104](mapas.md#preguntas-az-104-del-día-23) |
| 24 | [Alertas y grupos de acciones](../assets/mapas/dia-24.svg) | [Caso guiado](mapas.md#día-24) · [Preguntas AZ-104](mapas.md#preguntas-az-104-del-día-24) |
| 25 | [Azure Backup y restauración](../assets/mapas/dia-25.svg) | [Caso guiado](mapas.md#día-25) · [Preguntas AZ-104](mapas.md#preguntas-az-104-del-día-25) |
| 26 | [Azure Site Recovery y continuidad](../assets/mapas/dia-26.svg) | [Caso guiado](mapas.md#día-26) · [Preguntas AZ-104](mapas.md#preguntas-az-104-del-día-26) |

---

<div align="center">

[⬅️ 04 · Redes Virtuales](../04-virtual-networking/README.md) · [🏠 Inicio](../README.md) · [06 · Proyecto Integrador ➡️](../06-capstone-project/README.md)

</div>
