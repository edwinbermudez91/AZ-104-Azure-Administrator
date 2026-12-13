<div align="center">

# ☁️ AZ-104 · Microsoft Azure Administrator (Guía Práctica en Español)

**Aprende Azure desde cero hasta nivel certificación AZ-104.** Explicaciones claras paso a paso, analogías para principiantes, laboratorios reales con Azure CLI, autoevaluaciones, mapas mentales y prompts listos para estudiar de forma interactiva con **NotebookLM**.

![AZ-104](https://img.shields.io/badge/Certificaci%C3%B3n-AZ--104-0078D4?style=flat-square&logo=microsoftazure&logoColor=white)
![Licencia MIT](https://img.shields.io/badge/Licencia-MIT-2563eb?style=flat-square)
![Plan](https://img.shields.io/badge/Plan-28_D%C3%ADas_•_24_Mapas-059669?style=flat-square)
![NotebookLM](https://img.shields.io/badge/Interactivo-NotebookLM-7c3aed?style=flat-square)

[⚡ Empieza aquí](#-cómo-empezar-desde-cero) · [🧭 Ruta de aprendizaje](#-ruta-de-aprendizaje-az-104) · [📚 Módulos 01–05](#-módulos-del-curso) · [🧠 Mapas + NotebookLM](#-estudio-interactivo-con-notebooklm) · [🛠️ Cheat Sheets](#-recursos-y-práctica-extra)

</div>

> ⚠️ **Importante antes de practicar:** Usa siempre una **suscripción de pruebas** (Azure Free Account / crédito educativo), configura alertas de presupuesto y ejecuta la limpieza (`az group delete`) al terminar cada laboratorio. Este repositorio es una guía independiente en español y no está afiliado a Microsoft.

---

## ⚡ Cómo empezar desde cero

¿Es tu primera vez con Azure? Sigue estos **4 pasos en orden** (diseñados para dedicar **2 horas al día durante 4 semanas**: 36 min de teoría, 60 min de práctica y 24 min de validación):

1. **Prepara tu entorno:** Instala Azure CLI, Git y Bicep siguiendo [**00 · Preparación del entorno**](00-getting-started/environment-setup.md).
2. **Organiza tu calendario:** Revisa el [**Plan de estudio de 28 días**](00-getting-started/study-plan.md) y el [**Plan de 24 mapas mentales**](00-getting-started/mapas-mentales.md).
3. **Estudia módulo por módulo:** Lee la explicación paso a paso de cada módulo (`01` → `05`), haz su laboratorio y valida con su quiz.
4. **Refuerza con NotebookLM:** Al final de cada módulo encontrarás su **Mapa Mental** y un **prompt listo para NotebookLM** para repasar con audio, tarjetas y preguntas interactivas.

---

## 🧭 Ruta de aprendizaje AZ-104

```mermaid
flowchart LR
    P["00 · Entorno y Plan 28 días"] --> M1["01 · Identidad y Gobernanza (20–25%)"]
    M1 --> M2["02 · Almacenamiento (15–20%)"]
    M2 --> M4["04 · Redes Virtuales (15–20%)"]
    M4 --> M3["03 · Cómputo (20–25%)"]
    M3 --> M5["05 · Monitorización y Respaldo (10–15%)"]
    M5 --> P6["06 · Proyecto Integrador"]
    M5 --> P7["07 · Simulacros Examen"]
```

---

## 📚 Módulos del curso

| Módulo | Peso Examen | Qué aprenderás desde cero | Teoría y Paso a Paso | Laboratorio | Quiz | Mapas (28 días) |
| :---: | :---: | :--- | :--- | :---: | :---: | :---: |
| **01** | **20–25 %** | Microsoft Entra ID, RBAC, Policy y Resource Locks | [Abrir Módulo 01](01-identity-and-governance/README.md) | [Lab 01](01-identity-and-governance/labs/lab-01/README.md) · [02](01-identity-and-governance/labs/lab-02/README.md) · [03](01-identity-and-governance/labs/lab-03/README.md) | [Quiz 01](01-identity-and-governance/quizzes/quiz-01.md) | [Días 1–3](01-identity-and-governance/mapas.md) |
| **02** | **15–20 %** | Storage Accounts, LRS/ZRS/GRS, Blob, Files y SAS | [Abrir Módulo 02](02-storage/README.md) | [Lab 01](02-storage/labs/lab-01/README.md) · [02](02-storage/labs/lab-02/README.md) · [03](02-storage/labs/lab-03/README.md) | [Quiz 01](02-storage/quizzes/quiz-01.md) | [Días 4–6](02-storage/mapas.md) |
| **03** | **20–25 %** | VMs, Availability Zones, VMSS, Bicep, App Service y Contenedores | [Abrir Módulo 03](03-compute/README.md) | [Lab 01](03-compute/labs/lab-01/README.md) · [02](03-compute/labs/lab-02/README.md) · [03](03-compute/labs/lab-03/README.md) | [Quiz 01](03-compute/quizzes/quiz-01.md) | [Días 15–20](03-compute/mapas.md) |
| **04** | **15–20 %** | VNet, Subredes, NSG, Peering, UDR, DNS Privado y Load Balancer | [Abrir Módulo 04](04-virtual-networking/README.md) | [Lab 01](04-virtual-networking/labs/lab-01/README.md) · [02](04-virtual-networking/labs/lab-02/README.md) · [03](04-virtual-networking/labs/lab-03/README.md) | [Quiz 01](04-virtual-networking/quizzes/quiz-01.md) | [Días 8–14](04-virtual-networking/mapas.md) |
| **05** | **10–15 %** | Azure Monitor, Log Analytics (KQL), Alertas, Backup y Site Recovery | [Abrir Módulo 05](05-monitoring-and-backup/README.md) | [Lab 01](05-monitoring-and-backup/labs/lab-01/README.md) · [02](05-monitoring-and-backup/labs/lab-02/README.md) · [03](05-monitoring-and-backup/labs/lab-03/README.md) | [Quiz 01](05-monitoring-and-backup/quizzes/quiz-01.md) | [Días 22–26](05-monitoring-and-backup/mapas.md) |

---

## 🧠 Estudio interactivo con NotebookLM

Al final de **cada módulo (`01`–`05`)** incluimos un **Mapa Mental en Mermaid** y una guía para usar [**NotebookLM**](https://notebooklm.google.com/) de Google como tutor interactivo:

1. Entra a [notebooklm.google.com](https://notebooklm.google.com/) y crea un nuevo cuaderno llamado `AZ-104 Azure Administrator`.
2. Agrega como fuentes los archivos `README.md` y `mapas.md` del módulo que estás estudiando (o la URL de Microsoft Learn).
3. Haz clic en **Mapa mental (Mind Map)** en el panel derecho de NotebookLM para explorar cada concepto haciendo clic en sus ramas, o usa **Resumen de audio (Audio Overview)** y los **prompts interactivos** incluidos al final de cada módulo.

---

## 🛠️ Recursos y práctica extra

| Recurso | Para qué sirve | Enlace |
| :--- | :--- | :--- |
| **Proyecto Integrador** | Arquitectura completa combinando VNet, VMs, LB, Storage y Backup | [06 · Proyecto integrador](06-capstone-project/README.md) |
| **Simulacros de Examen** | Guía para practicar con la evaluación oficial de Microsoft Learn | [07 · Simulacros](07-practice-exams/README.md) |
| **Cheat Sheet Azure CLI** | Comandos esenciales listos para copiar durante tus labs | [08 · Azure CLI](08-cheat-sheets/azure-cli.md) |
| **Cheat Sheet KQL** | Consultas Kusto para Log Analytics y diagnóstico en Azure Monitor | [08 · KQL](08-cheat-sheets/kql.md) |
| **Roadmap del Repositorio** | Próximos laboratorios y mejoras planificadas | [Ver ROADMAP](ROADMAP.md) |
| **Documentación Oficial** | Guía oficial de estudio y laboratorios de Microsoft Learning | [Study Guide AZ-104](https://learn.microsoft.com/es-es/credentials/certifications/resources/study-guides/az-104) · [Labs Oficiales](https://microsoftlearning.github.io/AZ-104-MicrosoftAzureAdministrator/) |

---

## 📄 Licencia

Distribuido bajo la [licencia MIT](LICENSE). Los comandos requieren validación en tu propia suscripción de pruebas en Azure.
