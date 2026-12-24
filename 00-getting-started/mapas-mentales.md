# AZ-104 · Plan de mapas mentales para la teoría

[Plan de estudio](study-plan.md) · [Empezar con el día 1](../01-identity-and-governance/mapas.md#día-1) · [Calendario](#calendario) · [Plantilla](#plantilla-para-otro-tema)

Dedica los **36 minutos de teoría** de cada día a resolver una pregunta con un dibujo. El [índice de mapas](../README.md#mapas-mentales) reúne cinco resúmenes, 24 mapas diarios y [11 mapas de las presentaciones](temario.md). El calendario incluye cuatro días de repaso. Elige **Ver mapa** para estudiar directamente o abre el título del tema para resolver el caso antes de ver la respuesta.

La [guía oficial del AZ-104](https://learn.microsoft.com/es-es/credentials/certifications/resources/study-guides/az-104) define las aptitudes medidas desde el 17 de abril de 2026. El calendario, los dibujos y los casos son propuestas de estudio de este repositorio. Las explicaciones técnicas se basan únicamente en documentación oficial de Microsoft.

## Práctica con los mapas

Al final de cada ficha encontrarás dos preguntas de opción múltiple con soluciones desplegables. Los enlaces M1 a M10 y M12 llevan a las fichas de las presentaciones. Si una ficha abarca varios días, reparte sus dos casos entre esas sesiones. En los días de repaso, vuelve a los casos que fallaste desde el [índice de preguntas por mapa](../07-practice-exams/README.md#preguntas-por-mapa).

Si abres un SVG directamente en el navegador, usa **Caso 1** o **Caso 2**, elige mentalmente una letra y pulsa **Ver respuesta y explicaciones**. Para repetir el caso, pulsa **Ocultar respuesta**. Los mismos ejercicios están disponibles en Markdown cuando el visor muestra el SVG como imagen estática.

## Cinco preguntas para recordar el temario

| Área y peso en el examen | Pregunta central | Apartados de la guía y días de estudio |
| --- | --- | --- |
| [Identidad y gobernanza](../01-identity-and-governance/mapas.md) · 20–25 % | ¿Quién puede hacer qué? | Usuarios y grupos (1), acceso a recursos (2), suscripciones y gobernanza (3) |
| [Almacenamiento](../02-storage/mapas.md) · 15–20 % | ¿Dónde está el dato y cómo lo protejo? | Acceso (4), cuentas (5), Files y Blob (6) |
| [Cómputo](../03-compute/mapas.md) · 20–25 % | ¿Qué ejecuta la aplicación? | ARM y Bicep (17), VM (15–16), contenedores (20), App Service (18–19) |
| [Redes virtuales](../04-virtual-networking/mapas.md) · 15–20 % | ¿Cómo llega la solicitud? | Redes y rutas (8, 10, 11, 14), acceso seguro (9, 12, 14), DNS y balanceo (12–13) |
| [Monitorización y respaldo](../05-monitoring-and-backup/mapas.md) · 10–15 % | ¿Qué pasó y cómo me recupero? | Supervisión (14, 22–24), copias y recuperación (25–26) |

Los días siguen el orden del [plan de 28 días](study-plan.md). Los porcentajes indican el peso del examen. Si dos temas te cuestan igual, prioriza el de mayor peso en el siguiente repaso.

## Cómo usar los 36 minutos

| Minutos | Acción | Resultado |
| --- | --- | --- |
| 0–4 | El primer día escribe las cinco preguntas centrales. Después, reconstruye de memoria una relación de ayer. Desde la segunda semana añade otra de hace siete días. | Una duda concreta que quieras resolver. |
| 4–12 | Abre el tema del día, lee el caso y consulta la sección pertinente de Microsoft Learn al pie de la ficha. | Una frase que explique la decisión. |
| 12–22 | Cierra la lectura y dibuja el caso. Usa una pregunta central y etiquetas cortas. | Un dibujo que puedas explicar en voz alta. |
| 22–30 | Abre «Ver el mapa mental y comprobar mi respuesta». Lee la explicación y compara tu elección con la alternativa más cercana en la tabla. | El requisito que te hizo elegir una opción y descartar la otra. |
| 30–36 | Lee el consejo de examen, oculta el mapa y resuelve la variante. | Una respuesta que puedas justificar sin mirar. |

**Cómo elegir el dibujo.** Usa ramas para agrupar conceptos, una jerarquía para herencia, flechas para recorridos y una línea de tiempo para cambios. Si dudas entre servicios, dibuja dos caminos y escribe la condición que decide entre ellos. Si una rama exige otra explicación, pásala a una segunda hoja.

**Ejemplo breve.** Para recordar Azure RBAC, escribe «¿quién?, ¿qué?, ¿dónde?» y completa «grupo Soporte → Reader → grupo de recursos Web». Tapa el último dato y cambia el ámbito a la suscripción. Explica qué recursos heredan ahora el rol. [Revisar el ejemplo y su fuente](../01-identity-and-governance/mapas.md#día-2).

## Calendario

### Semana 1 · Identidad, gobernanza y almacenamiento

| Día | Tema | Pregunta para empezar el dibujo | Mapa, PDF y práctica |
| --- | --- | --- | --- |
| 1 | [Usuarios y grupos de Microsoft Entra](../01-identity-and-governance/mapas.md#día-1) | ¿Quién es y cómo recupera el acceso? | [Ver mapa](../assets/mapas/dia-01.svg) · [M1](../01-identity-and-governance/temario.md#m1) |
| 2 | [Roles y ámbitos de Azure RBAC](../01-identity-and-governance/mapas.md#día-2) | ¿Quién puede hacer qué y dónde? | [Ver mapa](../assets/mapas/dia-02.svg) · [M2](../01-identity-and-governance/temario.md#m2) |
| 3 | [Gobernanza y costos](../01-identity-and-governance/mapas.md#día-3) | ¿Qué control se aplica a cada necesidad? | [Ver mapa](../assets/mapas/dia-03.svg) · [M2](../01-identity-and-governance/temario.md#m2) |
| 4 | [Acceso a Azure Storage](../02-storage/mapas.md#día-4) | ¿Puedo llegar al servicio? ¿Tengo permiso de lectura? | [Ver mapa](../assets/mapas/dia-04.svg) · [M7](../02-storage/temario.md#m7) |
| 5 | [Cuenta y redundancia](../02-storage/mapas.md#día-5) | ¿Una o varias zonas? ¿Una o dos regiones? | [Ver mapa](../assets/mapas/dia-05.svg) · [M7](../02-storage/temario.md#m7) |
| 6 | [Azure Files y Blob Storage](../02-storage/mapas.md#día-6) | ¿Se sobrescribió un objeto o se borró un recurso compartido? | [Ver mapa](../assets/mapas/dia-06.svg) · [M7](../02-storage/temario.md#m7) |
| 7 | [Repaso de identidad y almacenamiento](#repaso-del-día-7) | Una persona quiere leer un blob. ¿Qué debe cumplirse? | Repaso |

### Semana 2 · Redes virtuales

| Día | Tema | Pregunta para empezar el dibujo | Mapa, PDF y práctica |
| --- | --- | --- | --- |
| 8 | [Red virtual, subredes e IP](../04-virtual-networking/mapas.md#día-8) | ¿A qué subred pertenece cada IP? | [Ver mapa](../assets/mapas/dia-08.svg) · [M4](../04-virtual-networking/temario.md#m4) |
| 9 | [Reglas efectivas de NSG y ASG](../04-virtual-networking/mapas.md#día-9) | ¿Qué regla deja pasar la conexión? | [Ver mapa](../assets/mapas/dia-09.svg) · [M4](../04-virtual-networking/temario.md#m4) · [Prioridad de NSG](../practicas-az/nsg.md) |
| 10 | [Emparejamiento de redes](../04-virtual-networking/mapas.md#día-10) | ¿Qué redes están unidas directamente? | [Ver mapa](../assets/mapas/dia-10.svg) · [M5](../04-virtual-networking/temario.md#m5) · [Peering global](../practicas-az/peering.md) |
| 11 | [Rutas definidas por el usuario](../04-virtual-networking/mapas.md#día-11) | ¿Qué prefijo coincide mejor? | [Ver mapa](../assets/mapas/dia-11.svg) · [M5](../04-virtual-networking/temario.md#m5) |
| 12 | [DNS privado y acceso a servicios](../04-virtual-networking/mapas.md#día-12) | ¿Qué IP debe devolver el nombre? | [Ver mapa](../assets/mapas/dia-12.svg) · [M4](../04-virtual-networking/temario.md#m4) · [M5](../04-virtual-networking/temario.md#m5) · [Subred y Blob](../practicas-az/storage.md) |
| 13 | [Balanceo de carga](../04-virtual-networking/mapas.md#día-13) | ¿Qué servidor recibe conexiones nuevas? | [Ver mapa](../assets/mapas/dia-13.svg) · [M6](../04-virtual-networking/temario.md#m6) · [Load Balancer](../practicas-az/balanceador.md) |
| 14 | [Bastion y diagnóstico de red](../04-virtual-networking/mapas.md#día-14) | ¿Quiero administrar una VM o diagnosticar el camino? | [Ver mapa](../assets/mapas/dia-14.svg) · [M6](../04-virtual-networking/temario.md#m6) · [Bastion](../practicas-az/bastion.md) |

### Semana 3 · Cómputo

| Día | Tema | Pregunta para empezar el dibujo | Mapa, PDF y práctica |
| --- | --- | --- | --- |
| 15 | [Componentes y traslado de una VM](../03-compute/mapas.md#día-15) | ¿Qué componentes se mueven con la VM? | [Ver mapa](../assets/mapas/dia-15.svg) · [M8](../03-compute/temario.md#m8) · [Bastion](../practicas-az/bastion.md) |
| 16 | [Disponibilidad y conjuntos de escalado](../03-compute/mapas.md#día-16) | ¿Qué fallo quiero tolerar y cuántas instancias necesito? | [Ver mapa](../assets/mapas/dia-16.svg) · [M8](../03-compute/temario.md#m8) |
| 17 | [Plantillas ARM y Bicep](../03-compute/mapas.md#día-17) | ¿Compilo, descompilo o implemento? | [Ver mapa](../assets/mapas/dia-17.svg) · [M3](../03-compute/temario.md#m3) |
| 18 | [Plan de App Service y escalado](../03-compute/mapas.md#día-18) | ¿Más capacidad por instancia o más instancias? | [Ver mapa](../assets/mapas/dia-18.svg) · [M9](../03-compute/temario.md#m9) |
| 19 | [Ranuras de implementación](../03-compute/mapas.md#día-19) | ¿Dónde queda la versión anterior? | [Ver mapa](../assets/mapas/dia-19.svg) · [M9](../03-compute/temario.md#m9) |
| 20 | [Registro y ejecución de contenedores](../03-compute/mapas.md#día-20) | ¿Quién almacena la imagen y quién la ejecuta? | [Ver mapa](../assets/mapas/dia-20.svg) · [M9](../03-compute/temario.md#m9) |
| 21 | [Repaso de cómputo y redes](#repaso-del-día-21) | ¿Qué cambia si una aplicación pasa de una VM a App Service? | Repaso · [Application Gateway](../practicas-az/aplicacion.md) |

### Semana 4 · Monitorización, respaldo y simulacros

| Día | Tema | Pregunta para empezar el dibujo | Mapa, PDF y práctica |
| --- | --- | --- | --- |
| 22 | [Métricas, actividad y registros](../05-monitoring-and-backup/mapas.md#día-22) | ¿Busco una cifra, un cambio o un evento? | [Ver mapa](../assets/mapas/dia-22.svg) · [M12](../05-monitoring-and-backup/temario.md#m12) · [Supervisión de VM y web](../practicas-az/monitor.md) |
| 23 | [Consultas KQL en Log Analytics](../05-monitoring-and-backup/mapas.md#día-23) | ¿Qué filas entran y qué columnas quedan? | [Ver mapa](../assets/mapas/dia-23.svg) · [M12](../05-monitoring-and-backup/temario.md#m12) · [Supervisión de VM y web](../practicas-az/monitor.md) |
| 24 | [Alertas y grupos de acciones](../05-monitoring-and-backup/mapas.md#día-24) | ¿Qué detecta y qué avisa? | [Ver mapa](../assets/mapas/dia-24.svg) · [M12](../05-monitoring-and-backup/temario.md#m12) · [Supervisión de VM y web](../practicas-az/monitor.md) |
| 25 | [Azure Backup y restauración](../05-monitoring-and-backup/mapas.md#día-25) | ¿Qué punto conserva el estado que necesito? | [Ver mapa](../assets/mapas/dia-25.svg) · [M10](../05-monitoring-and-backup/temario.md#m10) |
| 26 | [Azure Site Recovery y continuidad](../05-monitoring-and-backup/mapas.md#día-26) | ¿Quiero restaurar datos o reanudar el servicio? | [Ver mapa](../assets/mapas/dia-26.svg) · [M10](../05-monitoring-and-backup/temario.md#m10) |
| 27 | [Primer simulacro](#repaso-del-día-27) | ¿Qué palabra del caso cambiaba la respuesta? | Repaso |
| 28 | [Segundo simulacro](#repaso-del-día-28) | ¿Puedo explicar una decisión por cada área? | Repaso |

## Repasos

En los días 7 y 21, usa 12 minutos para reconstruir los mapas, 12 para resolver el caso integrado y 12 para verificarlo con las lecturas de las fichas. En los días 27 y 28, conserva los 36 minutos de teoría y usa el resto del bloque de estudio para los [simulacros](../07-practice-exams/README.md) y su revisión.

### Repaso del día 7

Une los días 2, 3 y 4. Una persona tiene Reader sobre una cuenta de almacenamiento con un bloqueo CanNotDelete y llega por una red permitida. Quiere leer un blob mediante Microsoft Entra ID. Dibuja por separado el acceso de administración y el acceso al dato.

<details>
<summary><img src="../assets/botones/pill-desplegar.svg" height="20" align="absmiddle" alt="Desplegar" /> &nbsp;<b>Comprobar la decisión</b></summary>

Reader permite consultar la configuración de la cuenta y el bloqueo protege la cuenta contra la eliminación. Para leer el contenido con Entra ID se necesitan permisos sobre los datos, por ejemplo, el rol Storage Blob Data Reader en un ámbito adecuado. Marca el contenedor como posible ámbito y explica qué cambiaría al ampliar el rol a la cuenta. [Acceso a blobs con roles de Azure](https://learn.microsoft.com/es-es/azure/storage/blobs/assign-azure-role-data-access) · [Alcance de los bloqueos](https://learn.microsoft.com/es-es/azure/azure-resource-manager/management/lock-resources).

</details>

### Repaso del día 21

Dibuja una aplicación web en dos VM con un balanceador. Luego dibuja otra versión en App Service. Marca dónde decides la capacidad, el número de instancias y la publicación de una versión nueva. Comprueba el resultado con los días 13, 16, 18 y 19.

<details>
<summary><img src="../assets/botones/pill-desplegar.svg" height="20" align="absmiddle" alt="Desplegar" /> &nbsp;<b>Comprobar la decisión</b></summary>

En las VM señala el tamaño, el número de instancias y el sondeo del balanceador. En App Service marca el plan, su escalado y, si el nivel las admite, las ranuras de ensayo y producción. El intercambio de ranuras cambia la versión publicada. [Opciones de VM](https://learn.microsoft.com/es-es/azure/virtual-machines/availability) · [Planes de App Service](https://learn.microsoft.com/es-es/azure/app-service/overview-hosting-plans) · [Ranuras](https://learn.microsoft.com/es-es/azure/app-service/deploy-staging-slots).

</details>

### Repaso del día 27

Tras el primer simulacro, elige tres errores o respuestas dudosas. Dedica 12 minutos a cada uno. Dibuja las dos opciones que confundiste, subraya la condición decisiva y verifica la elección en la fuente de la ficha. Conserva solo la idea del caso en tus apuntes.

### Repaso del día 28

Usa cinco minutos por área para explicar una decisión sin consultar el modelo. Dedica los 11 minutos restantes a contrastar el segundo simulacro con tus dibujos y a marcar qué debes repetir. Si un error reaparece, formula una variante que cambie un solo dato.

## Plantilla para otro tema

Copia esta ficha al ampliar una rama o al corregir un error del simulacro.

```text
Día y tema  ____________________    Próximo repaso  __________
Pregunta que debo responder  ________________________________
Idea central  ── relación ──►  concepto o decisión
              └─ condición ─►  otra posibilidad
Si cambia __________________, mi respuesta cambia porque ____
Fuente de Microsoft Learn y sección  ________________________
[ ] Lo dibujo de memoria   [ ] Explico las flechas   [ ] Resuelvo la variante
```

Marca el tema como aprendido cuando puedas completar las tres casillas sin mirar la solución. Si falta alguna, vuelve a dibujar solo la relación dudosa al inicio de la siguiente sesión.
