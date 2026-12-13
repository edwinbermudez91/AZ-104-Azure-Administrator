# 01 · Identidad y Gobernanza (20–25 % del examen AZ-104)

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
- **Usuarios Miembros (Member):** empleados internos de tu organización (`ana@miempresa.com`).
- **Usuarios Invitados (Guest / B2B):** colaboradores externos que inician sesión con su propia cuenta.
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
1. **Confundir `Contributor` con `Owner`:** si necesitas asignar roles RBAC, `Contributor` fallará (`AuthorizationFailed`); necesitas `Owner` o `User Access Administrator`.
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
- 💻 **Comandos rápidos:** [Cheat Sheet Azure CLI](../08-cheat-sheets/azure-cli.md)
- 📚 **Microsoft Learn:** [Documentación oficial de Azure RBAC](https://learn.microsoft.com/es-es/azure/role-based-access-control/overview) · [Azure Policy](https://learn.microsoft.com/es-es/azure/governance/policy/overview)

---

## 🧠 Mapa Mental del Módulo 01

```mermaid
mindmap
  root((01 · Identidad y Gobernanza))
    Microsoft Entra ID
      Usuarios Miembros e Invitados B2B
      Grupos de Seguridad y Licencias
      SSPR Autoservicio de Contraseña
    Ámbitos y Herencia
      Management Group
      Suscripción
      Resource Group
      Recurso individual
    Azure RBAC
      Quién · Principal
      Qué · Owner vs Contributor vs Reader
      Dónde · Scope heredado hacia abajo
    Gobernanza y Costos
      Azure Policy · Reglas sobre propiedades
      Locks · CanNotDelete y ReadOnly
      Tags y Alertas de Presupuesto
```

---

## 🎧 Estudio Interactivo con NotebookLM (`notellm`)

Lleva este módulo a [**NotebookLM**](https://notebooklm.google.com/) para estudiar de forma interactiva:
1. Abre [notebooklm.google.com](https://notebooklm.google.com/) y sube este archivo (`01-identity-and-governance/README.md`) junto con [`mapas.md`](mapas.md).
2. En el panel derecho pulsa **Mapa mental** para navegar cada concepto haciendo clic en las ramas, o **Resumen de audio** para escucharlo como podcast.
3. Pega este prompt en el chat de NotebookLM para practicar como en el examen:

```text
Actúa como instructor experto de AZ-104. Usando únicamente mis fuentes del Módulo 01 (Identidad y Gobernanza):
1. Hazme 5 preguntas tipo caso práctico de examen (una a la vez) sobre Entra ID, herencia de RBAC, diferencia entre RBAC y Azure Policy, y Resource Locks.
2. Espera mi respuesta antes de mostrar la solución y explícame paso a paso por qué las otras opciones son incorrectas.
```

---

<div align="center">

[⬅️ 00 · Entorno](../00-getting-started/environment-setup.md) · [🏠 Inicio](../README.md) · [02 · Almacenamiento ➡️](../02-storage/README.md)

</div>
