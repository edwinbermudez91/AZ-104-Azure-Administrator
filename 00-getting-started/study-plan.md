# Plan de 28 días

> 🧭 **Navegación:** [🏠 Inicio](../README.md) · [00 · Entorno](./environment-setup.md) · [00 · Mapas mentales](./mapas-mentales.md)

Para los 36 minutos diarios de teoría, sigue el [calendario de mapas mentales](mapas-mentales.md#calendario). Dibuja el caso de memoria, abre la solución y resuelve la variante.

El [índice de las 11 presentaciones](temario.md) indica qué páginas consultar y qué prácticas corresponden a cada PDF. El orden semanal sigue las dependencias del plan. Por ejemplo, M3 se trabaja el día 17 para interpretar una plantilla después de estudiar redes y máquinas virtuales.

| Semana | Días | Temas | Fichas en orden de estudio |
| --- | --- | --- | --- |
| 1 | 1–7 | Entra ID, dispositivos, RBAC, Policy, cuotas, Storage, SAS, repaso | [M1](../01-identity-and-governance/temario.md#m1) · [M2](../01-identity-and-governance/temario.md#m2) · [M7](../02-storage/temario.md#m7) |
| 2 | 8–14 | VNet, NSG, DNS, peering, VPN, UDR, balanceo y diagnóstico | [M4](../04-virtual-networking/temario.md#m4) · [M5](../04-virtual-networking/temario.md#m5) · [M6](../04-virtual-networking/temario.md#m6) |
| 3 | 15–21 | VM, escalado, ARM/Bicep, App Service, dominios, ranuras, contenedores, repaso | [M8](../03-compute/temario.md#m8) · [M3](../03-compute/temario.md#m3) · [M9](../03-compute/temario.md#m9) |
| 4 | 22–28 | Monitor, AMA, DCR, KQL, alertas, Backup, Site Recovery y dos simulacros | [M12](../05-monitoring-and-backup/temario.md#m12) · [M10](../05-monitoring-and-backup/temario.md#m10) |

## Prácticas con PowerShell 7

Usa el bloque de práctica de los días indicados. En el [modo local](../practicas-az/README.md#repaso-local) dibuja primero la topología. Si haces un despliegue, reserva tiempo para validar y retirar el grupo al terminar.

| Días | Práctica | Pregunta de control |
| --- | --- | --- |
| 9 y 10 | [Prioridad de NSG](../practicas-az/nsg.md) · [Peering global](../practicas-az/peering.md) | ¿La ruta existe y las reglas admiten el flujo? |
| 12 | [Subred y Blob](../practicas-az/storage.md) | ¿Cómo distinguir la autorización de datos del acceso de red? |
| 13 y 21 | [Load Balancer](../practicas-az/balanceador.md) · [Application Gateway](../practicas-az/aplicacion.md) | ¿Qué cambia al pasar de conexiones TCP a rutas HTTP? |
| 14–15 | [Bastion](../practicas-az/bastion.md) | ¿Qué puerto corresponde a cada tramo de la sesión? |
| 22–24 | [Supervisión de VM y web](../practicas-az/monitor.md) | ¿Qué señal alimenta cada tabla y qué activa la alerta? |

Para mantener las dos horas diarias, usa el mapa de la presentación como lectura de los minutos 4–12 y reserva una parte de los 24 minutos de preguntas para sus dos casos. Anota qué condición descartó cada alternativa y vuelve a las que fallaste durante el repaso.

Completa los laboratorios iniciales y usa los oficiales para los temas pendientes. Meta orientativa: 85% en simulacros independientes.
