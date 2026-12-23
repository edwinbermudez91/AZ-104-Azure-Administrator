# Identidad y gobernanza en mapas

[Plan de 28 días](../00-getting-started/mapas-mentales.md) · [Mapa del módulo 01](../assets/mapas/modulo-01.svg) · [Volver al módulo](README.md)

**¿Quién puede actuar, sobre qué recurso y bajo qué condiciones?**

Intenta resolver el caso con un dibujo antes de abrir el modelo. Después, corrige una relación y prueba la variante.

## Día 1

### Usuarios y grupos de Microsoft Entra

**Mapa mental**

Dibuja la ficha de una persona. Separa su identidad, los grupos a los que pertenece y la forma de recuperar el acceso.

**Resuelve el caso**

Una invitada ya pertenece a un grupo. ¿Basta ese dato para asegurar que puede restablecer su contraseña por sí misma?

<details>
<summary>Ver el mapa mental y comprobar mi respuesta</summary>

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
<summary>Ver también el diagrama del caso</summary>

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

## Día 2

### Roles y ámbitos de Azure RBAC

**Asignación de rol**

Escribe tres preguntas junto a una asignación de rol. ¿Quién recibe el permiso? ¿Qué puede hacer? ¿Dónde se aplica?

**Resuelve el caso**

El grupo Soporte tiene el rol Reader en el grupo de recursos Web. ¿Qué permite esa asignación sobre una VM de Web y otra de Datos?

<details>
<summary>Ver el mapa mental y comprobar mi respuesta</summary>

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
<summary>Ver también el diagrama del caso</summary>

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

## Día 3

### Gobernanza y costos

**Árbol de decisión**

Dibuja cuatro necesidades y el control que corresponde a cada una. Encima escribe la jerarquía de ámbitos, desde el grupo de administración hasta el recurso.

**Resuelve el caso**

Quieres impedir que se elimine una VM y recibir un aviso al alcanzar el 80 % del presupuesto. ¿Qué dos controles necesitas?

<details>
<summary>Ver el mapa mental y comprobar mi respuesta</summary>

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
<summary>Ver también el diagrama del caso</summary>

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
