# Identidad y gobernanza en mapas

[Plan de 28 días](../00-getting-started/mapas-mentales.md) · [Mapa del módulo 01](../assets/mapas/modulo-01.svg) · [Volver al módulo](README.md)

**¿Quién puede actuar, sobre qué recurso y bajo qué condiciones?**

Cada día incluye un caso guiado y dos preguntas originales de práctica. Intenta responder antes de abrir las soluciones. También puedes practicar con las [preguntas de síntesis del módulo](README.md#preguntas-az-104-del-módulo-01).

**Ir a las preguntas** · [Día 1](#preguntas-az-104-del-día-1) · [Día 2](#preguntas-az-104-del-día-2) · [Día 3](#preguntas-az-104-del-día-3)

## Día 1

**Repaso con las diapositivas** · [M1 · Identidades y dispositivos](temario.md#m1)

### Usuarios y grupos de Microsoft Entra

[Resolver las dos preguntas de examen](#preguntas-az-104-del-día-1)

**Mapa mental**

Dibuja la ficha de una persona. Separa su identidad, los grupos a los que pertenece y la forma de recuperar el acceso.

**Resuelve el caso**

Una invitada ya pertenece a un grupo. ¿Basta ese dato para asegurar que puede restablecer su contraseña por sí misma?

<details>
<summary><img src="../assets/botones/pill-desplegar.svg" height="20" align="absmiddle" alt="Desplegar" /> &nbsp;<b>Ver el mapa mental y comprobar mi respuesta</b></summary>

![Mapa mental de Usuarios y grupos de Microsoft Entra](../assets/mapas/dia-01.svg)

[Abrir el mapa del día 1 a tamaño completo](../assets/mapas/dia-01.svg)

**La pertenencia al grupo es insuficiente.** Comprueba qué organización administra la contraseña, si la cuenta está incluida en el autoservicio y si dispone de los métodos requeridos. Para una identidad externa, la recuperación puede depender de su proveedor de identidad.

<!-- repaso:01 -->
#### Cómo se relacionan los componentes

El **tipo de usuario** describe la relación con el inquilino. El **proveedor de identidad** indica dónde se autentica. Un invitado B2B puede usar credenciales externas. La pertenencia a un grupo puede dar acceso o licencias, pero para restablecer la contraseña también cuentan el origen de la identidad, la directiva de autoservicio (SSPR) y los métodos registrados.

| Componente | Qué determina | Qué revisar |
| --- | --- | --- |
| Usuario | Identidad y propiedades | Tipo de usuario y origen de la cuenta |
| Grupo asignado | Miembros elegidos expresamente | Quién agregó o quitó a la persona |
| Grupo dinámico | Miembros según una regla | Atributos que cumplen la condición |
| SSPR | Recuperación de la contraseña | Cobertura y métodos de verificación |

> [!TIP]
> Si la pertenencia debe cambiar al cambiar de departamento, busca una regla dinámica y comprueba que el atributo esté actualizado.

<details>
<summary><img src="../assets/botones/pill-desplegar.svg" height="20" align="absmiddle" alt="Desplegar" /> &nbsp;<b>Ver también el diagrama del caso</b></summary>

```mermaid
flowchart TD
    U["Usuario en Microsoft Entra ID"] --> I["Identidad"]
    U --> G["Grupos"]
    U --> R["Autoservicio de contraseña · SSPR"]
    I --> P["Propiedades y tipo de usuario"]
    G --> L["Pertenencia y licencias de grupo"]
    R --> M["Directiva y métodos registrados"]
```

</details>

</details>

**Prueba una variante**

Cambia de invitada a miembro interno. Rodea los datos que comprobarías antes de concluir que el autoservicio está disponible.

Microsoft Learn · [Grupos](https://learn.microsoft.com/es-es/entra/fundamentals/concept-learn-about-groups) · [Restablecimiento de contraseña](https://learn.microsoft.com/es-es/entra/identity/authentication/concept-sspr-howitworks) · [Identidades externas](https://learn.microsoft.com/es-es/entra/external-id/user-properties) · [Licencias de grupo](https://learn.microsoft.com/es-es/entra/fundamentals/concept-group-based-licensing) · [Pertenencia dinámica](https://learn.microsoft.com/es-es/entra/identity/users/groups-dynamic-membership)

#### Preguntas AZ-104 del día 1

Elige una sola opción en cada caso antes de desplegar la respuesta.

**Caso 1 · Altas y bajas en Ventas**

Cada noche se sincroniza el atributo department de los empleados. Debes mantener un grupo de seguridad con quienes tengan el valor Ventas y retirar automáticamente a quienes cambien de área. Hay licencias para pertenencia dinámica. ¿Qué eliges?

- **A.** Un grupo con miembros asignados y un propietario de Ventas
- **B.** Un grupo dinámico de dispositivos
- **C.** Un grupo dinámico de usuarios con una regla sobre department
- **D.** Un grupo asignado con una licencia de producto

<details>
<summary><img src="../assets/botones/pill-desplegar.svg" height="20" align="absmiddle" alt="Desplegar" /> &nbsp;<b>Ver respuesta y explicación de las cuatro opciones</b></summary>

**Respuesta correcta · C**

Entra ID vuelve a evaluar la regla al cambiar las propiedades y ajusta la pertenencia.

**Por qué se descartan las demás opciones**

- **A.** El propietario podría actualizar la lista, pero la asignación manual no sigue los cambios del atributo.
- **B.** Evalúa dispositivos. El caso requiere evaluar propiedades de las personas.
- **D.** La licencia se distribuye a miembros existentes. No decide quién entra o sale del grupo.

Microsoft Learn · [Grupos dinámicos](https://learn.microsoft.com/es-es/entra/identity/users/groups-dynamic-membership) · [Grupos de Entra ID](https://learn.microsoft.com/es-es/entra/fundamentals/concept-learn-about-groups)

</details>

**Caso 2 · Recuperación de una cuenta**

Una empleada sin rol administrativo tiene una cuenta nativa de Entra ID incluida en el autoservicio de contraseña. La directiva exige dos métodos. Solo tiene uno registrado. Ya recuperó el acceso con ayuda del administrador. ¿Cómo la preparas para el próximo incidente sin debilitar la directiva?

- **A.** Registrar un segundo método distinto admitido por la directiva
- **B.** Volver a incluir la cuenta en el grupo habilitado
- **C.** Reducir a uno los métodos exigidos
- **D.** Cambiar el tipo de usuario a Guest

<details>
<summary><img src="../assets/botones/pill-desplegar.svg" height="20" align="absmiddle" alt="Desplegar" /> &nbsp;<b>Ver respuesta y explicación de las cuatro opciones</b></summary>

**Respuesta correcta · A**

Así tendrá los dos métodos de verificación que exige el autoservicio.

**Por qué se descartan las demás opciones**

- **B.** La cuenta ya está cubierta. El problema es el número de métodos registrados.
- **C.** Permitiría usar el método actual a costa de cambiar el requisito de seguridad.
- **D.** Cambiar la relación con el directorio no registra un método adicional.

Microsoft Learn · [Restablecimiento de contraseña](https://learn.microsoft.com/es-es/entra/identity/authentication/concept-sspr-howitworks) · [Identidad de invitados](https://learn.microsoft.com/es-es/entra/external-id/user-properties)

</details>

## Día 2

**Repaso con las diapositivas** · [M2 · Gobernanza, cumplimiento y costos](temario.md#m2)

### Roles y ámbitos de Azure RBAC

[Resolver las dos preguntas de examen](#preguntas-az-104-del-día-2)

**Asignación de rol**

Escribe tres preguntas junto a una asignación de rol. ¿Quién recibe el permiso? ¿Qué puede hacer? ¿Dónde se aplica?

**Resuelve el caso**

El grupo Soporte tiene el rol Reader en el grupo de recursos Web. ¿Qué permite esa asignación sobre una VM de Web y otra de Datos?

<details>
<summary><img src="../assets/botones/pill-desplegar.svg" height="20" align="absmiddle" alt="Desplegar" /> &nbsp;<b>Ver el mapa mental y comprobar mi respuesta</b></summary>

![Mapa mental de Roles y ámbitos de Azure RBAC](../assets/mapas/dia-02.svg)

[Abrir el mapa del día 2 a tamaño completo](../assets/mapas/dia-02.svg)

**Permite consultar la configuración de la VM de Web.** El rol se hereda hacia los recursos del grupo. Esta asignación no concede permisos sobre la VM de Datos. Para calcular el acceso total, revisa las demás asignaciones aplicables.

<!-- repaso:02 -->
#### Cómo se relacionan los componentes

Una **asignación** une una identidad, un rol y un ámbito. La jerarquía va de grupo de administración a suscripción, grupo de recursos y recurso. Los permisos se acumulan. Si Ana es Contributor en la suscripción y Reader en un grupo de recursos, la segunda asignación conserva los permisos heredados. Revisa también posibles denegaciones y condiciones. El nombre en inglés del rol de administración de RBAC es **Role Based Access Control Administrator**.

| Rol integrado | Gestión de recursos | Asignación de roles de Azure |
| --- | --- | --- |
| Reader | Consulta la configuración | Sin permiso para asignar roles |
| Contributor | Crea, modifica y elimina recursos | Sin permiso para asignar roles |
| Administrador de RBAC | Administra acceso con Azure RBAC | Puede asignar roles en su ámbito |
| Owner | Administra recursos y acceso | Puede asignar roles en su ámbito |

> [!TIP]
> Un rol más limitado en un recurso no anula otro heredado. Suma las asignaciones directas y las recibidas por grupos.

<details>
<summary><img src="../assets/botones/pill-desplegar.svg" height="20" align="absmiddle" alt="Desplegar" /> &nbsp;<b>Ver también el diagrama del caso</b></summary>

```mermaid
flowchart TD
    A["Asignación de Azure RBAC"] --> Q["Quién · grupo Soporte"]
    A --> R["Qué · Reader"]
    A --> D["Dónde · grupo Web"]
    D --> V["VM de Web · hereda el rol"]
```

</details>

</details>

**Prueba una variante**

Mueve la asignación a la suscripción que contiene ambos grupos. Redibuja las dos ramas que ahora heredan Reader.

Microsoft Learn · [Asignaciones y ámbito](https://learn.microsoft.com/es-es/azure/role-based-access-control/overview) · [Roles integrados](https://learn.microsoft.com/es-es/azure/role-based-access-control/built-in-roles) · [Grupos de administración](https://learn.microsoft.com/es-es/azure/governance/management-groups/overview) · [Permisos de los roles generales](https://learn.microsoft.com/es-es/azure/role-based-access-control/built-in-roles/general)

#### Preguntas AZ-104 del día 2

Elige una sola opción en cada caso antes de desplegar la respuesta.

**Caso 1 · Acceso de auditoría**

Una auditora debe consultar la configuración de todos los recursos actuales y futuros de rg-pagos. No debe modificarlos ni poder ver otros grupos. No tiene asignaciones previas. ¿Qué asignación única satisface el mínimo privilegio?

- **A.** Reader en la suscripción
- **B.** Contributor en rg-pagos
- **C.** Reader en cada recurso actual
- **D.** Reader en rg-pagos

<details>
<summary><img src="../assets/botones/pill-desplegar.svg" height="20" align="absmiddle" alt="Desplegar" /> &nbsp;<b>Ver respuesta y explicación de las cuatro opciones</b></summary>

**Respuesta correcta · D**

La lectura se hereda a los recursos actuales y futuros dentro de ese grupo.

**Por qué se descartan las demás opciones**

- **A.** También podría consultar los recursos de los demás grupos.
- **B.** Concede escritura y eliminación además de lectura.
- **C.** No cubre los recursos que se creen mañana y requiere varias asignaciones.

Microsoft Learn · [Ámbitos de Azure RBAC](https://learn.microsoft.com/es-es/azure/role-based-access-control/scope-overview) · [Roles integrados](https://learn.microsoft.com/es-es/azure/role-based-access-control/built-in-roles)

</details>

**Caso 2 · Permisos que persisten**

Luis recibe Contributor en la suscripción mediante el grupo Operadores. También tiene Reader directamente en rg-web. Esas son sus únicas asignaciones. Debe conservar la lectura de rg-web y perder toda capacidad de escritura en la suscripción. Los demás operadores conservarán su acceso. ¿Qué haces?

- **A.** Quitar la asignación Reader de Luis
- **B.** Retirar a Luis de Operadores y mantener Reader
- **C.** Cambiar el rol de Operadores a Reader
- **D.** Asignar Reader a Luis también en la suscripción

<details>
<summary><img src="../assets/botones/pill-desplegar.svg" height="20" align="absmiddle" alt="Desplegar" /> &nbsp;<b>Ver respuesta y explicación de las cuatro opciones</b></summary>

**Respuesta correcta · B**

Elimina el origen de la escritura heredada sin cambiar los permisos de los demás.

**Por qué se descartan las demás opciones**

- **A.** Deja vigente Contributor por pertenencia al grupo.
- **C.** Reduce el acceso de todo el equipo.
- **D.** Los permisos se acumulan. Otra asignación de lectura no elimina Contributor.

Microsoft Learn · [Asignaciones de Azure RBAC](https://learn.microsoft.com/es-es/azure/role-based-access-control/overview) · [Permisos de roles integrados](https://learn.microsoft.com/es-es/azure/role-based-access-control/built-in-roles/general) · [Ámbitos de Azure RBAC](https://learn.microsoft.com/es-es/azure/role-based-access-control/scope-overview)

</details>

## Día 3

**Repaso con las diapositivas** · [M2 · Gobernanza, cumplimiento y costos](temario.md#m2)

### Gobernanza y costos

[Resolver las dos preguntas de examen](#preguntas-az-104-del-día-3)

**Árbol de decisión**

Dibuja cuatro necesidades y el control que corresponde a cada una. Encima escribe la jerarquía de ámbitos, desde el grupo de administración hasta el recurso.

**Resuelve el caso**

Quieres impedir que se elimine una VM y recibir un aviso al alcanzar el 80 % del presupuesto. ¿Qué dos controles necesitas?

<details>
<summary><img src="../assets/botones/pill-desplegar.svg" height="20" align="absmiddle" alt="Desplegar" /> &nbsp;<b>Ver el mapa mental y comprobar mi respuesta</b></summary>

![Mapa mental de Gobernanza y costos](../assets/mapas/dia-03.svg)

[Abrir el mapa del día 3 a tamaño completo](../assets/mapas/dia-03.svg)

**Un bloqueo CanNotDelete y una alerta de presupuesto al 80 %.** El bloqueo protege la VM frente a su eliminación en el plano de administración. El aviso por sí solo deja los recursos en ejecución.

<!-- repaso:03 -->
#### Cómo se relacionan los componentes

Una **definición de directiva** contiene la condición y el efecto. La asignación determina dónde se evalúa. Una iniciativa agrupa definiciones. Un bloqueo se hereda desde el ámbito superior y afecta al plano de administración. Por ejemplo, proteger la cuenta contra el borrado deja aparte las operaciones sobre sus blobs.

| Control | Efecto | Consecuencia |
| --- | --- | --- |
| Audit | Registra incumplimientos | El despliegue puede continuar |
| Deny | Rechaza una solicitud no conforme | Evita crear recursos fuera de la regla |
| Modify | Ajusta propiedades compatibles | Puede copiar una etiqueta del grupo |
| CanNotDelete | Impide la eliminación | Admite modificaciones autorizadas |
| ReadOnly | Restringe cambios y borrado | También puede impedir acciones POST |

> [!TIP]
> Las etiquetas del grupo no se heredan automáticamente. Para corregir recursos existentes con Modify, revisa la tarea de corrección y su identidad.

<details>
<summary><img src="../assets/botones/pill-desplegar.svg" height="20" align="absmiddle" alt="Desplegar" /> &nbsp;<b>Ver también el diagrama del caso</b></summary>

```mermaid
flowchart LR
    A["¿Qué necesitas?"] --> B["Exigir una región permitida"]
    A --> C["Evitar la eliminación"]
    A --> D["Clasificar por proyecto"]
    A --> E["Avisar sobre el gasto"]
    B --> F["Azure Policy · Deny"]
    C --> G["Bloqueo · CanNotDelete"]
    D --> H["Etiqueta"]
    E --> I["Presupuesto y alerta"]
```

</details>

</details>

**Prueba una variante**

Escribe «grupo de administración → suscripción → grupo de recursos → recurso». Marca qué recursos heredan un bloqueo del grupo y añade una recomendación de ahorro de Azure Advisor como tema de consulta.

Microsoft Learn · [Azure Policy](https://learn.microsoft.com/es-es/azure/governance/policy/overview) · [Bloqueos](https://learn.microsoft.com/es-es/azure/azure-resource-manager/management/lock-resources) · [Presupuestos](https://learn.microsoft.com/es-es/azure/cost-management-billing/costs/tutorial-acm-create-budgets) · [Organización y etiquetas](https://learn.microsoft.com/es-es/azure/azure-resource-manager/management/overview) · [Azure Advisor](https://learn.microsoft.com/es-es/azure/advisor/advisor-cost-recommendations) · [Herencia de etiquetas](https://learn.microsoft.com/es-es/azure/azure-resource-manager/management/tag-resources) · [Efecto Modify](https://learn.microsoft.com/es-es/azure/governance/policy/concepts/effect-modify) · [Efecto Audit](https://learn.microsoft.com/es-es/azure/governance/policy/concepts/effect-audit)

#### Preguntas AZ-104 del día 3

Elige una sola opción en cada caso antes de desplegar la respuesta.

**Caso 1 · Etiquetas en recursos existentes**

Cada grupo de recursos tiene la etiqueta CentroCosto. Cientos de recursos compatibles carecen de ella. Debes copiar el valor del grupo en los recursos existentes y en las nuevas altas. ¿Qué solución de Azure Policy eliges?

- **A.** Modify con identidad autorizada y una tarea de corrección
- **B.** Audit y una evaluación de cumplimiento
- **C.** Etiquetar de nuevo el grupo de recursos
- **D.** Modify y esperar únicamente la evaluación periódica

<details>
<summary><img src="../assets/botones/pill-desplegar.svg" height="20" align="absmiddle" alt="Desplegar" /> &nbsp;<b>Ver respuesta y explicación de las cuatro opciones</b></summary>

**Respuesta correcta · A**

Modify puede incorporar la etiqueta en solicitudes nuevas. La tarea corrige los recursos existentes usando los permisos de la identidad.

**Por qué se descartan las demás opciones**

- **B.** Identifica los recursos afectados sin escribir la etiqueta.
- **C.** Los recursos no reciben automáticamente los valores del grupo.
- **D.** La evaluación detecta recursos existentes no conformes. Para actualizarlos en bloque falta la corrección.

Microsoft Learn · [Herencia de etiquetas](https://learn.microsoft.com/es-es/azure/azure-resource-manager/management/tag-resources) · [Efecto Modify](https://learn.microsoft.com/es-es/azure/governance/policy/concepts/effect-modify) · [Efecto Audit](https://learn.microsoft.com/es-es/azure/governance/policy/concepts/effect-audit)

</details>

**Caso 2 · Alerta anticipada de costos**

El presupuesto mensual es de 2 000 USD. Hoy se han consumido 1 300 USD y la previsión de cierre es de 2 200 USD. ¿Qué condición ya se cumple y detecta específicamente que se prevé superar el presupuesto completo?

- **A.** Costo real al 80 %
- **B.** Costo real al 100 %
- **C.** Costo previsto al 100 %
- **D.** Costo previsto al 120 %

<details>
<summary><img src="../assets/botones/pill-desplegar.svg" height="20" align="absmiddle" alt="Desplegar" /> &nbsp;<b>Ver respuesta y explicación de las cuatro opciones</b></summary>

**Respuesta correcta · C**

La previsión supera los 2 000 USD. La alerta avisa al equipo sin detener el consumo por sí sola.

**Por qué se descartan las demás opciones**

- **A.** El umbral es 1 600 USD y solo se han consumido 1 300.
- **B.** El gasto acumulado aún no alcanza los 2 000 USD.
- **D.** Se necesitaría una previsión de 2 400 USD, superior a la actual.

Microsoft Learn · [Presupuestos](https://learn.microsoft.com/es-es/azure/cost-management-billing/costs/tutorial-acm-create-budgets)

</details>
