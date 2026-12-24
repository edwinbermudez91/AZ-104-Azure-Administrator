<img src="../assets/titulos/mod-01-header.svg" width="100%" alt="Módulo 01 · Identidad y Gobernanza" />


> 🧭 **Navegación:** [🏠 Inicio](../README.md) · [⬅️ 00 · Entorno](../00-getting-started/environment-setup.md) · [🧪 Lab 01](labs/lab-01/README.md) · [✅ Quiz 01](quizzes/quiz-01.md) · [🗓️ Mapas Días 1–3](mapas.md) · [02 · Almacenamiento ➡️](../02-storage/README.md)

---

## 🎯 ¿Qué aprenderás en este módulo?

Antes de crear servidores o bases de datos en Azure, debes responder una pregunta fundamental: **¿quién puede entrar, qué puede hacer y cómo evitamos que alguien borre algo crítico por accidente?**

> 💡 **Analogía del edificio corporativo:**
> - **Microsoft Entra ID** es la **recepción y tu carné de empleado** (dice *quién eres*).
> - **Azure RBAC** son los **permisos de tu llave** (dice *en qué pisos puedes entrar y si solo puedes mirar o también modificar*).
> - **Azure Policy** son las **reglas del edificio** (ej. *"nadie puede construir oficinas fuera de East US"*).
> - **Resource Locks** es el **candado físico en la puerta** (impide borrar una sala aunque tengas llave de administrador).

---

## 📖 Explicación Detallada Paso a Paso (Para Principiantes)

### Paso 1 · Microsoft Entra ID (Identidades: Usuarios, Grupos e Invitados)
**Microsoft Entra ID** (antes llamado Azure Active Directory) es el sistema de identidades de Microsoft. Cada persona o aplicación tiene un identificador único:
- **Member** indica una relación de miembro con el directorio. Suele corresponder a personal interno.
- **Guest** indica una relación de invitado. En colaboración B2B, comprueba también qué proveedor autentica a la persona.
- **Grupos (Seguridad y Microsoft 365):** en lugar de dar permisos persona por persona, asignas permisos a un grupo (ej. `Soporte-Tier1`) y metes o sacas usuarios de ese grupo.
- **SSPR (Self-Service Password Reset):** permite a los usuarios restablecer su propia contraseña si tienen registrados sus métodos de verificación (teléfono, app Authenticator) y están incluidos en la directiva.

### Paso 2 · Jerarquía de Ámbitos (¿Dónde se aplican los permisos?)
En Azure todo está organizado como una muñeca rusa de **4 niveles**, y **los permisos se heredan hacia abajo**:

1. **Management Group (Grupo de administración):** agrupa varias suscripciones (ej. *Producción* vs *Pruebas*).
2. **Subscription (Suscripción):** unidad de facturación y límites.
3. **Resource Group (Grupo de recursos):** carpeta lógica para un proyecto (ej. `rg-tienda-prod`).
4. **Resource (Recurso):** una VM, una Storage Account o una base de datos individual.

### Paso 3 · Azure RBAC (Role-Based Access Control)
Para dar un permiso con RBAC siempre respondes **3 preguntas**:
1. **¿Quién? (Security Principal):** Usuario, Grupo o Managed Identity.
2. **¿Qué puede hacer? (Role Definition):**
   - `Owner`: control total **y** puede dar permisos a otros.
   - `Contributor`: puede crear/modificar/borrar recursos, pero **no** puede dar permisos a otros.
   - `Reader`: solo puede ver configuraciones (no modifica ni lee datos internos como blobs).
3. **¿Dónde? (Scope):** Management Group, Suscripción, Resource Group o Recurso.

```bash
# Ejemplo práctico: dar permiso Reader a un grupo sobre un Resource Group
az role assignment create \
  --assignee "<OBJECT_ID_DEL_GRUPO>" \
  --role "Reader" \
  --scope "/subscriptions/<SUB_ID>/resourceGroups/rg-az104-lab-01"
```

### Paso 4 · Azure Policy vs Azure RBAC (¡Pregunta clásica de examen!)
Muchos principiantes confunden RBAC con Policy:
- **RBAC** controla **quién** puede ejecutar acciones (ej. *¿Ana puede crear una VM?*).
- **Azure Policy** controla **qué propiedades están permitidas** sin importar quién lo intente (ej. *ninguna VM puede crearse sin etiqueta `Proyecto`, aunque sea Owner*).

### Paso 5 · Resource Locks (Bloqueos contra borrado accidental)
Incluso un `Owner` puede ejecutar `az group delete` por error. Para evitar desastres en producción existen dos bloqueos:
- **`CanNotDelete`:** puedes leer y modificar el recurso, pero **no borrarlo** hasta quitar el lock.
- **`ReadOnly`:** solo puedes leer; **no puedes modificar ni borrar** (ojo: en una Storage Account, `ReadOnly` también bloquea operaciones que generan tokens/escrituras administrativas).

```bash
# Proteger un Resource Group contra borrado accidental
az lock create --name "no-borrar-prod" --lock-type CanNotDelete --resource-group "rg-az104-lab-01"
```

### Paso 6 · Control de Costos y Etiquetas (Tags)
- **Tags (`clave=valor`):** etiquetas como `Ambiente=Pruebas` o `CentroCosto=TI` para agrupar gastos y automatizar apagados (las etiquetas **no** se heredan automáticamente salvo que uses Azure Policy).
- **Budgets (Presupuestos):** envían alertas por correo/webhook cuando el gasto real o previsto supera un porcentaje (ej. `80%`).

---

## ⚠️ Errores Típicos de Principiante
1. **Asignar roles con Contributor** falla si ese es tu único rol. Comprueba si tienes permisos de asignación mediante Role Based Access Control Administrator, User Access Administrator u Owner en el ámbito necesario.
2. **Creer que `CanNotDelete` bloquea modificaciones:** `CanNotDelete` solo impide borrar; para congelar cambios se usa `ReadOnly`.
3. **Esperar que los Tags se hereden solos:** los recursos dentro de un Resource Group no heredan sus tags automáticamente sin una Policy de tipo `Modify` / `Append`.

---

## 🧪 Práctica y Recursos del Módulo
- 🛠️ **Laboratorios guiados (3 prácticas paso a paso):**
  1. [Lab 01 — Resource Locks (`CanNotDelete`)](labs/lab-01/README.md)
  2. [Lab 02 — Grupos en Entra ID y Roles Azure RBAC](labs/lab-02/README.md)
  3. [Lab 03 — Azure Policy y Etiquetas Obligatorias](labs/lab-03/README.md)
- ✅ **Autoevaluación:** [Quiz 01 — Identidad y gobernanza](quizzes/quiz-01.md)
- 🗓️ **Tarjetas de 28 días:** [Mapas de teoría (Días 1 a 3)](mapas.md) · [Calendario completo](../00-getting-started/mapas-mentales.md#calendario)
- **Mapas por presentación** · [M1 · Identidades y dispositivos](temario.md#m1) · [M2 · Gobernanza, cumplimiento y costos](temario.md#m2)
- 💻 **Comandos rápidos:** [Cheat Sheet Azure CLI](../08-cheat-sheets/azure-cli.md)
- 📚 **Microsoft Learn:** [Documentación oficial de Azure RBAC](https://learn.microsoft.com/es-es/azure/role-based-access-control/overview) · [Azure Policy](https://learn.microsoft.com/es-es/azure/governance/policy/overview)

---

## 🧠 Mapa mental del módulo 01

![Mapa mental de Identidad y gobernanza](../assets/mapas/modulo-01.svg)

[Abrir el mapa a tamaño completo](../assets/mapas/modulo-01.svg) · [Resolver las dos preguntas del módulo](#preguntas-az-104-del-módulo-01) · [Consultar el calendario](../00-getting-started/mapas-mentales.md#calendario)

<!-- repaso:m01 -->
### Cómo se relacionan los componentes

Entra ID identifica a la persona o aplicación. Azure RBAC evalúa sus permisos en un ámbito. Azure Policy comprueba las propiedades de la solicitud y los bloqueos protegen las operaciones de administración. Una misma solicitud puede superar un control y fallar en otro.

| Necesidad | Control | Decisión en un caso |
| --- | --- | --- |
| Dar acceso a Soporte | Azure RBAC | Asignar un rol al grupo en el ámbito mínimo |
| Limitar regiones | Azure Policy con Deny | Rechazar un despliegue fuera de la lista |
| Evitar el borrado | Bloqueo CanNotDelete | Permitir cambios y proteger el recurso |
| Vigilar el gasto | Presupuesto con alerta | Avisar al alcanzar el umbral definido |

> [!TIP]
> Si un Owner puede crear otras VM pero falla solo en una región, revisa la directiva aplicada al ámbito antes de ampliar permisos.

Microsoft Learn · [Azure RBAC](https://learn.microsoft.com/es-es/azure/role-based-access-control/overview) · [Azure Policy](https://learn.microsoft.com/es-es/azure/governance/policy/overview) · [Bloqueos](https://learn.microsoft.com/es-es/azure/azure-resource-manager/management/lock-resources) · [Presupuestos](https://learn.microsoft.com/es-es/azure/cost-management-billing/costs/tutorial-acm-create-budgets)

**¿Qué cambia al asignar un rol a la suscripción en lugar de asignarlo a un solo recurso?** Intenta responder de memoria. Después abre el mapa del tema o resuelve el caso para comprobar tu respuesta con Microsoft Learn.

### Preguntas AZ-104 del módulo 01

Elige una sola opción en cada caso antes de desplegar la respuesta.

**Caso 1 · Despliegues fuera de región**

El equipo puede crear máquinas virtuales en una suscripción. Debe conservar ese permiso, pero cualquier alta fuera de las dos regiones autorizadas debe rechazarse antes de crear el recurso. ¿Qué configuras?

- **A.** Una directiva con efecto Audit
- **B.** Una directiva de regiones permitidas con efecto Deny
- **C.** El rol Reader en la suscripción
- **D.** El rol Contributor en cada grupo

<details>
<summary><img src="../assets/botones/pill-desplegar.svg" height="20" align="absmiddle" alt="Desplegar" /> &nbsp;<b>Ver respuesta y explicación de las cuatro opciones</b></summary>

**Respuesta correcta · B**

Evalúa la ubicación solicitada y bloquea la creación si la región queda fuera de la lista.

**Por qué se descartan las demás opciones**

- **A.** Registra el incumplimiento y deja continuar la solicitud.
- **C.** Restringiría la creación en todas las regiones si fuera el único rol. Tampoco revoca permisos heredados.
- **D.** Permite gestionar recursos en esos ámbitos sin imponer una lista de regiones.

Microsoft Learn · [Asignaciones de Azure RBAC](https://learn.microsoft.com/es-es/azure/role-based-access-control/overview) · [Azure Policy](https://learn.microsoft.com/es-es/azure/governance/policy/overview) · [Efecto Deny](https://learn.microsoft.com/es-es/azure/governance/policy/concepts/effect-deny) · [Efecto Audit](https://learn.microsoft.com/es-es/azure/governance/policy/concepts/effect-audit)

</details>

**Caso 2 · Protección de la cuenta**

Operaciones debe poder cambiar la configuración de una cuenta de almacenamiento. También se exige impedir su eliminación accidental por un administrador mientras la protección esté activa. ¿Qué aplicas a la cuenta?

- **A.** Una etiqueta Protegida con valor Sí
- **B.** Un bloqueo ReadOnly
- **C.** Una alerta de presupuesto
- **D.** Un bloqueo CanNotDelete

<details>
<summary><img src="../assets/botones/pill-desplegar.svg" height="20" align="absmiddle" alt="Desplegar" /> &nbsp;<b>Ver respuesta y explicación de las cuatro opciones</b></summary>

**Respuesta correcta · D**

Impide eliminar la cuenta por el plano de administración y permite cambios autorizados. El bloqueo no protege individualmente los blobs.

**Por qué se descartan las demás opciones**

- **A.** La etiqueta clasifica el recurso. Por sí sola no bloquea operaciones.
- **B.** También impediría los cambios administrativos que necesita Operaciones.
- **C.** Avisa sobre el gasto y carece de control sobre la eliminación del recurso.

Microsoft Learn · [Bloqueos de recursos](https://learn.microsoft.com/es-es/azure/azure-resource-manager/management/lock-resources) · [Herencia de etiquetas](https://learn.microsoft.com/es-es/azure/azure-resource-manager/management/tag-resources) · [Presupuestos](https://learn.microsoft.com/es-es/azure/cost-management-billing/costs/tutorial-acm-create-budgets)

</details>

| Día | Mapa mental | Práctica |
| --- | --- | --- |
| 1 | [Usuarios y grupos de Microsoft Entra](../assets/mapas/dia-01.svg) | [Caso guiado](mapas.md#día-1) · [Preguntas AZ-104](mapas.md#preguntas-az-104-del-día-1) |
| 2 | [Roles y ámbitos de Azure RBAC](../assets/mapas/dia-02.svg) | [Caso guiado](mapas.md#día-2) · [Preguntas AZ-104](mapas.md#preguntas-az-104-del-día-2) |
| 3 | [Gobernanza y costos](../assets/mapas/dia-03.svg) | [Caso guiado](mapas.md#día-3) · [Preguntas AZ-104](mapas.md#preguntas-az-104-del-día-3) |

---

<div align="center">

[⬅️ 00 · Entorno](../00-getting-started/environment-setup.md) · [🏠 Inicio](../README.md) · [02 · Almacenamiento ➡️](../02-storage/README.md)

</div>
