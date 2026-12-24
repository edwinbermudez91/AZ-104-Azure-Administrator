<div align="center">

# ☁️ AZ-104 · Microsoft Azure Administrator (Guía Práctica en Español)

<!-- Fila 1: Badges Principales -->
<p align="center">
  <a href="https://github.com/edwinbermudez91/AZ-104-Azure-Administrator/actions/workflows/check-links.yml"><img src="https://github.com/edwinbermudez91/AZ-104-Azure-Administrator/actions/workflows/check-links.yml/badge.svg" alt="Validar Enlaces" /></a>
  <a href="https://learn.microsoft.com/es-es/credentials/certifications/resources/study-guides/az-104"><img src="./assets/botones/badge-az104.svg" height="24" alt="Certificación Azure AZ-104" /></a>
  <a href="./00-getting-started/study-plan.md"><img src="./assets/botones/badge-plan.svg" height="24" alt="Plan 28 Días y 40 Mapas" /></a>
  <a href="#mapas-mentales"><img src="./assets/botones/badge-mapas.svg" height="24" alt="Abrir los mapas mentales" /></a>
  <a href="./LICENSE"><img src="./assets/botones/badge-mit.svg" height="24" alt="Licencia MIT" /></a>
</p>

<!-- Fila 2: Redes Sociales y Portafolio de Edwin Bermúdez -->
<p align="center">
  <a href="https://edwinbermudez91.github.io/"><img src="./assets/botones/soc-web.svg" height="26" alt="Portafolio Web" /></a>
  <a href="https://www.linkedin.com/in/edwin-bermudez-cuervo"><img src="./assets/botones/soc-linkedin.svg" height="26" alt="LinkedIn" /></a>
  <a href="https://www.youtube.com/@edwinbermudez91"><img src="./assets/botones/soc-youtube.svg" height="26" alt="YouTube @edwinbermudez91" /></a>
  <a href="https://www.instagram.com/ing.edwinbermudez/"><img src="./assets/botones/soc-instagram.svg" height="26" alt="Instagram @ing.edwinbermudez" /></a>
  <a href="https://www.credly.com/users/edwin-harley-bermudez-cuervo/"><img src="./assets/botones/soc-credly.svg" height="26" alt="Credly" /></a>
  <a href="https://github.com/edwinbermudez91"><img src="./assets/botones/soc-github.svg" height="26" alt="GitHub @edwinbermudez91" /></a>
</p>

<p align="center">
  <b>Aprende Azure desde cero hasta nivel certificación <a href="https://learn.microsoft.com/es-es/credentials/certifications/resources/study-guides/az-104">Microsoft Azure Administrator (AZ-104)</a>.</b><br>
  Explicaciones paso a paso, laboratorios con Azure CLI, PowerShell 7 y Bicep, autoevaluaciones y <b>mapas mentales</b> para repasar cada tema sin conexión.<br>
  <sub>🔗 Parte del ecosistema práctico Cloud Native &amp; DevOps de <a href="https://github.com/edwinbermudez91"><b>@edwinbermudez91</b></a>.</sub>
</p>

<!-- Barra Limpia de Módulos del Curso -->
<p align="center">
  <a href="./00-getting-started/environment-setup.md"><img src="./assets/botones/mod-00.svg" height="24" alt="00 Entorno" /></a>
  <a href="./01-identity-and-governance/README.md"><img src="./assets/botones/mod-01.svg" height="24" alt="01 Identidad" /></a>
  <a href="./02-storage/README.md"><img src="./assets/botones/mod-02.svg" height="24" alt="02 Storage" /></a>
  <a href="./03-compute/README.md"><img src="./assets/botones/mod-03.svg" height="24" alt="03 Cómputo" /></a>
  <a href="./04-virtual-networking/README.md"><img src="./assets/botones/mod-04.svg" height="24" alt="04 Redes" /></a>
  <a href="./05-monitoring-and-backup/README.md"><img src="./assets/botones/mod-05.svg" height="24" alt="05 Monitoreo" /></a>
  <a href="./06-capstone-project/README.md"><img src="./assets/botones/mod-06-08.svg" height="24" alt="06–08 Proyecto y Exámenes" /></a>
</p>

</div>

> [!WARNING]
> **Importante antes de practicar:** Usa siempre una **suscripción de pruebas** (Azure Free Account / crédito educativo), configura alertas de presupuesto y ejecuta la limpieza (`az group delete`) al terminar cada laboratorio. Este repositorio es una guía independiente en español y no está afiliado a Microsoft.

---

<a id="empieza-aqui"></a>

<img src="./assets/titulos/sec-empezar.svg" width="100%" alt="Cómo empezar desde cero" />

<br>

¿Es tu primera vez con Azure? Sigue estos **4 pasos en orden** (diseñados para dedicar **2 horas al día durante 4 semanas**: 36 min de teoría, 60 min de práctica y 24 min de validación):

1. **Prepara tu entorno:** Instala Azure CLI, Git y Bicep siguiendo [**00 · Preparación del entorno**](./00-getting-started/environment-setup.md).
2. **Organiza tu calendario:** Revisa el [**Plan de estudio de 28 días**](./00-getting-started/study-plan.md) y el [**Calendario de mapas mentales**](./00-getting-started/mapas-mentales.md).
3. **Estudia módulo por módulo:** Lee la explicación paso a paso de cada módulo (`01` → `05`), haz su laboratorio y valida con su quiz.
4. **Repasa con los [mapas mentales](#mapas-mentales)**. Elige una rama, intenta explicarla sin mirar y comprueba tu respuesta con el caso del día.

**[Practicar con PowerShell 7 y Bicep](./practicas-az/README.md)** · Siete escenarios adicionales con un modo local para predecir el resultado y una guía para comprobarlo en Azure. Prueba primero [dos reglas que coinciden con el mismo flujo](./practicas-az/nsg.md).

---

<a id="ruta-de-aprendizaje"></a>

<img src="./assets/titulos/sec-ruta.svg" width="100%" alt="Ruta de aprendizaje AZ-104" />

<br>

<details open>
<summary><img src="./assets/botones/pill-desplegar.svg" height="20" align="absmiddle" alt="Desplegar" /> &nbsp;<b>🗺️ Diagrama visual de la ruta (Módulos 00–07)</b></summary>
<br>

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

</details>

---

<a id="modulos"></a>

<img src="./assets/titulos/sec-modulos.svg" width="100%" alt="Módulos del curso" />

<br>

| Módulo | Peso Examen | Qué aprenderás desde cero | Teoría y Paso a Paso | Laboratorio | Quiz | Mapas (28 días) |
| :---: | :---: | :--- | :--- | :---: | :---: | :---: |
| **01** | **20–25 %** | Microsoft Entra ID, RBAC, Policy y Resource Locks | [Abrir Módulo 01](./01-identity-and-governance/README.md) | [Lab 01](./01-identity-and-governance/labs/lab-01/README.md) · [02](./01-identity-and-governance/labs/lab-02/README.md) · [03](./01-identity-and-governance/labs/lab-03/README.md) | [Quiz 01](./01-identity-and-governance/quizzes/quiz-01.md) | [Días 1–3](./01-identity-and-governance/mapas.md) |
| **02** | **15–20 %** | Storage Accounts, LRS/ZRS/GRS, Blob, Files y SAS | [Abrir Módulo 02](./02-storage/README.md) | [Lab 01](./02-storage/labs/lab-01/README.md) · [02](./02-storage/labs/lab-02/README.md) · [03](./02-storage/labs/lab-03/README.md) | [Quiz 01](./02-storage/quizzes/quiz-01.md) | [Días 4–6](./02-storage/mapas.md) |
| **03** | **20–25 %** | VMs, Availability Zones, VMSS, Bicep, App Service y Contenedores | [Abrir Módulo 03](./03-compute/README.md) | [Lab 01](./03-compute/labs/lab-01/README.md) · [02](./03-compute/labs/lab-02/README.md) · [03](./03-compute/labs/lab-03/README.md) | [Quiz 01](./03-compute/quizzes/quiz-01.md) | [Días 15–20](./03-compute/mapas.md) |
| **04** | **15–20 %** | VNet, Subredes, NSG, Peering, UDR, DNS Privado y Load Balancer | [Abrir Módulo 04](./04-virtual-networking/README.md) | [Lab 01](./04-virtual-networking/labs/lab-01/README.md) · [02](./04-virtual-networking/labs/lab-02/README.md) · [03](./04-virtual-networking/labs/lab-03/README.md) | [Quiz 01](./04-virtual-networking/quizzes/quiz-01.md) | [Días 8–14](./04-virtual-networking/mapas.md) |
| **05** | **10–15 %** | Azure Monitor, Log Analytics (KQL), Alertas, Backup y Site Recovery | [Abrir Módulo 05](./05-monitoring-and-backup/README.md) | [Lab 01](./05-monitoring-and-backup/labs/lab-01/README.md) · [02](./05-monitoring-and-backup/labs/lab-02/README.md) · [03](./05-monitoring-and-backup/labs/lab-03/README.md) | [Quiz 01](./05-monitoring-and-backup/quizzes/quiz-01.md) | [Días 22–26](./05-monitoring-and-backup/mapas.md) |

<details>
<summary><img src="./assets/botones/pill-desplegar.svg" height="20" align="absmiddle" alt="Desplegar" /> &nbsp;<b>✅ Checklist de Progreso del Estudiante (AZ-104)</b></summary>
<br>

- [ ] **00 · Entorno:** Azure CLI, Git y Bicep listos + plan de 28 días revisado.
- [ ] **01 · Identidad y Gobernanza (20–25%):** Labs 01–03 + Quiz 01 + Mapas (días 1–3).
- [ ] **02 · Almacenamiento (15–20%):** Labs 01–03 + Quiz 01 + Mapas (días 4–6).
- [ ] **04 · Redes Virtuales (15–20%):** Labs 01–03 + Quiz 01 + Mapas (días 8–14).
- [ ] **03 · Cómputo (20–25%):** Labs 01–03 + Quiz 01 + Mapas (días 15–20).
- [ ] **05 · Monitorización y Respaldo (10–15%):** Labs 01–03 + Quiz 01 + Mapas (días 22–26).
- [ ] **06 · Proyecto Integrador** y **07 · Simulacros de Examen**.

</details>

---

<a id="mapas-mentales"></a>

<img src="./assets/titulos/sec-mapas.svg" width="100%" alt="Mapas mentales del AZ-104" />

<br>

**[Estudiar con las diapositivas M1–M10 y M12](./00-getting-started/temario.md)** · Consulta las páginas de cada PDF, los temas que ya estaban cubiertos y las ampliaciones para el examen.

Hay **40 mapas mentales** en total. Son 5 resúmenes, 24 mapas diarios y 11 mapas nuevos, uno por presentación. Cada SVG incluye una tabla comparativa y un consejo para el examen. Puedes ampliar los mapas y consultarlos sin conexión con una copia local del repositorio.

Cada mapa tiene **dos preguntas de opción múltiple**. Abre el [índice de los 80 casos](./07-practice-exams/README.md#preguntas-por-mapa) para ir directamente a cualquier tema. Elige una respuesta y despliega la solución para ver por qué cada alternativa encaja o falla. Son ejercicios originales basados en Microsoft Learn.

Si abres el archivo SVG directamente en el navegador, usa **Caso 1** y **Caso 2** al pie del mapa. Para practicar en GitHub o en un visor de imágenes estáticas, abre la ficha del PDF o los casos de la última columna.

| Mapa del módulo | Mapas por día | Fichas por PDF | Casos y fuentes de Microsoft Learn |
| --- | --- | --- | --- |
| [01 · Identidad y gobernanza](./assets/mapas/modulo-01.svg) | [1](./assets/mapas/dia-01.svg) · [2](./assets/mapas/dia-02.svg) · [3](./assets/mapas/dia-03.svg) | [M1](./01-identity-and-governance/temario.md#m1) · [M2](./01-identity-and-governance/temario.md#m2) | [Resumen](./01-identity-and-governance/README.md#preguntas-az-104-del-módulo-01) · [Por tema](./01-identity-and-governance/mapas.md) |
| [02 · Almacenamiento](./assets/mapas/modulo-02.svg) | [4](./assets/mapas/dia-04.svg) · [5](./assets/mapas/dia-05.svg) · [6](./assets/mapas/dia-06.svg) | [M7](./02-storage/temario.md#m7) | [Resumen](./02-storage/README.md#preguntas-az-104-del-módulo-02) · [Por tema](./02-storage/mapas.md) |
| [03 · Cómputo](./assets/mapas/modulo-03.svg) | [15](./assets/mapas/dia-15.svg) · [16](./assets/mapas/dia-16.svg) · [17](./assets/mapas/dia-17.svg) · [18](./assets/mapas/dia-18.svg) · [19](./assets/mapas/dia-19.svg) · [20](./assets/mapas/dia-20.svg) | [M3](./03-compute/temario.md#m3) · [M8](./03-compute/temario.md#m8) · [M9](./03-compute/temario.md#m9) | [Resumen](./03-compute/README.md#preguntas-az-104-del-módulo-03) · [Por tema](./03-compute/mapas.md) |
| [04 · Redes virtuales](./assets/mapas/modulo-04.svg) | [8](./assets/mapas/dia-08.svg) · [9](./assets/mapas/dia-09.svg) · [10](./assets/mapas/dia-10.svg) · [11](./assets/mapas/dia-11.svg) · [12](./assets/mapas/dia-12.svg) · [13](./assets/mapas/dia-13.svg) · [14](./assets/mapas/dia-14.svg) | [M4](./04-virtual-networking/temario.md#m4) · [M5](./04-virtual-networking/temario.md#m5) · [M6](./04-virtual-networking/temario.md#m6) | [Resumen](./04-virtual-networking/README.md#preguntas-az-104-del-módulo-04) · [Por tema](./04-virtual-networking/mapas.md) |
| [05 · Monitorización y respaldo](./assets/mapas/modulo-05.svg) | [22](./assets/mapas/dia-22.svg) · [23](./assets/mapas/dia-23.svg) · [24](./assets/mapas/dia-24.svg) · [25](./assets/mapas/dia-25.svg) · [26](./assets/mapas/dia-26.svg) | [M10](./05-monitoring-and-backup/temario.md#m10) · [M12](./05-monitoring-and-backup/temario.md#m12) | [Resumen](./05-monitoring-and-backup/README.md#preguntas-az-104-del-módulo-05) · [Por tema](./05-monitoring-and-backup/mapas.md) |

[Ver los temas en el calendario de 28 días](./00-getting-started/mapas-mentales.md#calendario)

![Mapa mental de identidad y gobernanza con ramas de Entra ID, RBAC, gobernanza y costos](./assets/mapas/modulo-01.svg)

---

<img src="./assets/titulos/sec-recursos.svg" width="100%" alt="Recursos y práctica extra" />

<br>

| Recurso | Para qué sirve | Enlace |
| :--- | :--- | :--- |
| **Proyecto Integrador** | Arquitectura completa combinando VNet, VMs, LB, Storage y Backup | [06 · Proyecto integrador](./06-capstone-project/README.md) |
| **Simulacros de Examen** | Guía para practicar con la evaluación oficial de Microsoft Learn | [07 · Simulacros](./07-practice-exams/README.md) |
| **Cheat Sheet Azure CLI** | Comandos esenciales listos para copiar durante tus labs | [08 · Azure CLI](./08-cheat-sheets/azure-cli.md) |
| **Cheat Sheet KQL** | Consultas Kusto para Log Analytics y diagnóstico en Azure Monitor | [08 · KQL](./08-cheat-sheets/kql.md) |
| **Roadmap del Repositorio** | Próximos laboratorios y mejoras planificadas | [Ver ROADMAP](./ROADMAP.md) |
| **Documentación Oficial** | Guía oficial de estudio y laboratorios de Microsoft Learning | [Study Guide AZ-104](https://learn.microsoft.com/es-es/credentials/certifications/resources/study-guides/az-104) · [Labs Oficiales](https://microsoftlearning.github.io/AZ-104-MicrosoftAzureAdministrator/) |

<details>
<summary><img src="./assets/botones/pill-desplegar.svg" height="20" align="absmiddle" alt="Desplegar" /> &nbsp;<b>🚀 Ecosistema de Repositorios Relacionados</b></summary>
<br>

| Repositorio | Enfoque |
| :--- | :--- |
| [**☸️ `Fundamentos-Kubernetes`**](https://github.com/edwinbermudez91/Fundamentos-Kubernetes) | Workshop de 7 semanas desde cero hasta Helm y Proyecto Final. |
| [**🛡️ `blindando-kubernetes`**](https://github.com/edwinbermudez91/blindando-kubernetes) | Laboratorios prácticos de seguridad y *hardening* para **CKS**. |
| [**📊 `labs-observabilidad`**](https://github.com/edwinbermudez91/labs-observabilidad) | Laboratorios de observabilidad con Prometheus, Grafana, Loki, Tempo y eBPF. |
| [**🔄 `argocd`**](https://github.com/edwinbermudez91/argocd) | Guía de estudio y laboratorios paso a paso para la certificación **CNCF CAPA**. |

</details>

---

<img src="./assets/titulos/sec-licencia.svg" width="100%" alt="Licencia" />

<br>

Distribuido bajo la [licencia MIT](./LICENSE). Los comandos requieren validación en tu propia suscripción de pruebas en Azure.
