# Identidad y gobernanza · Mapas del temario

[Comparación con las diapositivas](../00-getting-started/temario.md) · [Resumen del área](README.md) · [Mapas diarios](mapas.md)

[M1 · Identidades y dispositivos](#m1) · [Dos preguntas](#casos-m1)

[M2 · Gobernanza, cumplimiento y costos](#m2) · [Dos preguntas](#casos-m2)

Elige una respuesta por caso antes de desplegar la solución. Los ejercicios son originales y las referencias técnicas proceden de Microsoft Learn.

## M1

### Identidades y dispositivos

[Día 1](mapas.md#día-1) · [Abrir SVG](../assets/mapas/temario-01.svg) · [Practicar](#casos-m1)

**La organización recibe 40 portátiles y contrata personal externo. ¿Qué identidad pertenece a la persona y cuál al equipo?**

**Directorio y suscripción.** El inquilino es la instancia de Entra ID que contiene usuarios, grupos y dispositivos. La suscripción delimita recursos y facturación. Un invitado B2B puede autenticarse con su proveedor de origen y tener un objeto en el directorio que comparte el recurso. Para diagnosticar un acceso entre organizaciones comprueba ambos directorios y el ámbito de Azure RBAC.

**Entra ID y AD DS.** Entra ID permite acceso a aplicaciones mediante protocolos modernos como OpenID Connect y SAML. Active Directory Domain Services ofrece unión al dominio, Kerberos, LDAP y directivas de grupo. Para una incorporación masiva descarga en Entra la plantilla CSV de la operación, conserva encabezados y columnas obligatorias, valida el archivo y revisa el resultado por fila.

**Licencias y recuperación.** Distingue cambiar una contraseña conocida de restablecer una olvidada. Entra ID Free admite el cambio para usuarios solo en la nube. Para el restablecimiento por autoservicio (SSPR), comprueba la licencia, la directiva y los métodos registrados. Si el cambio debe volver a AD DS, verifica la escritura diferida y la licencia correspondiente. Como referencia, P1 incluye acceso condicional y P2 añade las funciones completas de Identity Protection.

Microsoft Learn · [Licencias de SSPR](https://learn.microsoft.com/es-es/entra/identity/authentication/concept-sspr-licensing) · [Acceso condicional](https://learn.microsoft.com/es-es/entra/identity/conditional-access/overview) · [Identity Protection](https://learn.microsoft.com/es-es/entra/id-protection/overview-identity-protection)

![Mapa mental M1 · Identidades y dispositivos](../assets/mapas/temario-01.svg)

<!-- repaso:s01 -->

| Estado | Inicio de sesión habitual | Escenario |
| --- | --- | --- |
| Registrado | Cuenta local o personal | Equipo personal con acceso al trabajo |
| Unido a Entra ID | Cuenta de la organización | Equipo administrado desde la nube |
| Unido híbrido | Cuenta del dominio AD DS | Dominio local e identidad en Entra ID |

> [!TIP]
> Distingue registrar un dispositivo de inscribirlo en una herramienta de administración. Comprueba también qué cuenta inicia Windows.

**Microsoft Learn**

- Directorio · [Entra ID y AD DS](https://learn.microsoft.com/es-es/entra/fundamentals/compare) · [Usuarios B2B](https://learn.microsoft.com/es-es/entra/external-id/user-properties) · [Licencias de Entra](https://learn.microsoft.com/es-es/entra/fundamentals/licensing) · [Altas masivas](https://learn.microsoft.com/es-es/entra/identity/users/users-bulk-add)
- Dispositivos · [Identidades de dispositivo](https://learn.microsoft.com/es-es/entra/identity/devices/overview) · [Registro en Entra](https://learn.microsoft.com/es-es/entra/identity/devices/concept-device-registration) · [Unión a Entra](https://learn.microsoft.com/es-es/entra/identity/devices/concept-directory-join) · [Unión híbrida](https://learn.microsoft.com/es-es/entra/identity/devices/concept-hybrid-join)

### Casos M1

**Caso 1 · Equipos de una fábrica**

Los PC deben conservar la unión a AD DS y las directivas de grupo locales. También necesitan identidad de dispositivo en Microsoft Entra. ¿Qué estado corresponde?

- **A.** Solo unidos a Entra ID
- **B.** Unidos de forma híbrida
- **C.** Solo registrados como equipos personales
- **D.** Usuarios invitados B2B

<details>
<summary><img src="../assets/botones/pill-desplegar.svg" height="20" align="absmiddle" alt="Desplegar" /> &nbsp;<b>Ver respuesta y explicación de las cuatro opciones</b></summary>

**Respuesta correcta · B**

Mantienen la unión a AD DS y se registran como dispositivos en Entra ID.

**Por qué se descartan las demás opciones**

- **A.** El requisito incluye conservar la unión al dominio local.
- **C.** El registro personal no representa la unión al dominio exigida.
- **D.** B2B administra la colaboración de usuarios, no la unión de los PC.

Microsoft Learn · [Identidades de dispositivo](https://learn.microsoft.com/es-es/entra/identity/devices/overview) · [Unión a Entra](https://learn.microsoft.com/es-es/entra/identity/devices/concept-directory-join) · [Unión híbrida](https://learn.microsoft.com/es-es/entra/identity/devices/concept-hybrid-join)

</details>

**Caso 2 · Incorporación de empleados**

Debes crear 150 cuentas internas nuevas en el portal de Entra desde una lista y detectar errores por fila. ¿Qué procedimiento eliges?

- **A.** Crear un grupo dinámico
- **B.** Invitar en bloque a usuarios B2B
- **C.** Descargar los miembros actuales de un grupo
- **D.** Usar la plantilla CSV de creación masiva, validar e importar

<details>
<summary><img src="../assets/botones/pill-desplegar.svg" height="20" align="absmiddle" alt="Desplegar" /> &nbsp;<b>Ver respuesta y explicación de las cuatro opciones</b></summary>

**Respuesta correcta · D**

Crea usuarios a partir de los datos requeridos y permite revisar los resultados de la operación.

**Por qué se descartan las demás opciones**

- **A.** La regla selecciona objetos ya existentes y no crea cuentas.
- **B.** Generaría invitaciones externas y la solicitud es de cuentas internas.
- **C.** Exporta objetos existentes sin crear los nuevos.

Microsoft Learn · [Altas masivas](https://learn.microsoft.com/es-es/entra/identity/users/users-bulk-add) · [Grupos dinámicos](https://learn.microsoft.com/es-es/entra/identity/users/groups-dynamic-membership) · [Usuarios B2B](https://learn.microsoft.com/es-es/entra/external-id/user-properties)

</details>

[Volver a M1](#m1) · [Todas las presentaciones](../00-getting-started/temario.md) · [Más casos](../07-practice-exams/README.md#preguntas-por-mapa)

---

## M2

### Gobernanza, cumplimiento y costos

[Día 2](mapas.md#día-2) · [Día 3](mapas.md#día-3) · [Abrir SVG](../assets/mapas/temario-02.svg) · [Practicar](#casos-m2)

**Una administradora puede gestionar usuarios pero no desplegar una VM. ¿Qué comprobaciones explican el fallo?**

**Permisos efectivos.** Los roles de Entra regulan el directorio. Azure RBAC regula recursos. Lee la entidad, el rol y el ámbito. En una definición de rol, `Actions` y `NotActions` delimitan operaciones de administración. `DataActions` y `NotDataActions` delimitan operaciones de datos. Una exclusión en un rol no anula otro permiso concedido de forma independiente.

**Gobierno y costos.** Agrupa suscripciones en grupos de administración para aplicar controles comunes. Una iniciativa agrupa definiciones de Policy y la asignación fija dónde se evalúan. Comprueba el uso de cuota de vCPU de la familia y el total regional antes de solicitar un aumento. La cuota disponible tampoco garantiza capacidad física. Usa análisis de costos para investigar el gasto, presupuestos para avisar y Advisor para valorar ajustes de tamaño antes de adquirir compromisos.

![Mapa mental M2 · Gobernanza, cumplimiento y costos](../assets/mapas/temario-02.svg)

<!-- repaso:s02 -->

| Síntoma | Qué consultar | Decisión |
| --- | --- | --- |
| No puede crear VM | Azure RBAC | Revisar el permiso en el ámbito |
| Región rechazada | Azure Policy | Comprobar el efecto Deny |
| Faltan vCPU | Cuota de la suscripción | Revisar el total y la familia en la región |
| Gasto inesperado | Cost Management | Analizar el consumo por recurso |

> [!TIP]
> Si se agota la cuota, cambiar el rol o elevar el presupuesto no aumenta las vCPU permitidas. Revisa primero el límite que falló.

**Microsoft Learn**

- Autorización · [Roles de Azure y del directorio](https://learn.microsoft.com/es-es/azure/role-based-access-control/rbac-and-directory-admin-roles) · [Definiciones de roles](https://learn.microsoft.com/es-es/azure/role-based-access-control/role-definitions) · [Roles integrados](https://learn.microsoft.com/es-es/azure/role-based-access-control/built-in-roles/general)
- Gobernanza · [Directivas e iniciativas](https://learn.microsoft.com/es-es/azure/governance/policy/overview) · [Grupos de administración](https://learn.microsoft.com/es-es/azure/governance/management-groups/overview)
- Costos y cuotas · [Presupuestos](https://learn.microsoft.com/es-es/azure/cost-management-billing/costs/tutorial-acm-create-budgets) · [Recomendaciones de ahorro](https://learn.microsoft.com/es-es/azure/advisor/advisor-cost-recommendations) · [Solicitud de cuota](https://learn.microsoft.com/es-es/azure/quotas/quickstart-increase-quota-portal) · [Cuotas regionales](https://learn.microsoft.com/es-es/azure/quotas/regional-quota-requests)

### Casos M2

**Caso 1 · Dos roles sobre el mismo recurso**

Un rol personalizado excluye la eliminación de VM en NotActions. Otro rol del mismo usuario permite eliminarlas en el mismo grupo de recursos. Sin bloqueos, directivas restrictivas ni asignaciones de denegación, ¿qué acceso resulta?

- **A.** Se bloquea la eliminación por NotActions
- **B.** Prevalece el rol asignado más recientemente
- **C.** Se puede eliminar la VM mediante el segundo rol
- **D.** Se necesita además un rol de administrador de Entra

<details>
<summary><img src="../assets/botones/pill-desplegar.svg" height="20" align="absmiddle" alt="Desplegar" /> &nbsp;<b>Ver respuesta y explicación de las cuatro opciones</b></summary>

**Respuesta correcta · C**

Azure RBAC agrega los permisos concedidos en el ámbito aplicable. El segundo rol sí concede la operación.

**Por qué se descartan las demás opciones**

- **A.** Esa lista resta operaciones del primer rol sin crear una denegación global.
- **B.** El orden de las asignaciones no determina los permisos efectivos.
- **D.** La operación afecta a un recurso de Azure y no exige gestionar el directorio.

Microsoft Learn · [Roles de Azure y del directorio](https://learn.microsoft.com/es-es/azure/role-based-access-control/rbac-and-directory-admin-roles) · [Definiciones de roles](https://learn.microsoft.com/es-es/azure/role-based-access-control/role-definitions)

</details>

**Caso 2 · Cuota de una familia**

En la región quedan 12 vCPU de cuota total y 2 de la familia D solicitada. Necesitas una VM de esa familia con 4 vCPU sin liberar otras máquinas. ¿Qué límite debes ampliar?

- **A.** La cuota de la familia D en esa región
- **B.** Solo la cuota regional total
- **C.** El presupuesto de la suscripción
- **D.** La cuota de la familia D en otra región

<details>
<summary><img src="../assets/botones/pill-desplegar.svg" height="20" align="absmiddle" alt="Desplegar" /> &nbsp;<b>Ver respuesta y explicación de las cuatro opciones</b></summary>

**Respuesta correcta · A**

Faltan dos vCPU de esa familia aunque el límite regional agregado tenga margen.

**Por qué se descartan las demás opciones**

- **B.** Ya hay 12 disponibles y seguiría faltando cuota de familia.
- **C.** Ajusta la supervisión del gasto sin cambiar cuotas.
- **D.** La solicitud de despliegue sigue en la región original.

Microsoft Learn · [Solicitud de cuota](https://learn.microsoft.com/es-es/azure/quotas/quickstart-increase-quota-portal) · [Presupuestos](https://learn.microsoft.com/es-es/azure/cost-management-billing/costs/tutorial-acm-create-budgets) · [Cuotas regionales](https://learn.microsoft.com/es-es/azure/quotas/regional-quota-requests)

</details>

[Volver a M2](#m2) · [Todas las presentaciones](../00-getting-started/temario.md) · [Más casos](../07-practice-exams/README.md#preguntas-por-mapa)
