# 00 · Preparación del Entorno (Paso a Paso para Principiantes)

> 🧭 **Navegación:** [🏠 Inicio](../README.md) · [📅 Plan de 28 días](study-plan.md) · [🧠 Mapas mentales](mapas-mentales.md) · [Módulo 01 ➡️](../01-identity-and-governance/README.md)

Antes de crear recursos en Azure, prepara tu computador con las herramientas necesarias y verifica que estás conectado a una **suscripción de pruebas** para evitar cobros inesperados.

---

## Paso 1 · Instalar las herramientas básicas

Necesitarás una terminal **Bash** (macOS, Linux o Git Bash / WSL en Windows) y estas tres herramientas:

- **Git:** para clonar y actualizar el repositorio.
- **Azure CLI (`az`):** la herramienta oficial de línea de comandos para administrar Azure.
- **Bicep CLI:** para plantillas de infraestructura como código (se instala desde `az`).

Comprueba si ya las tienes instaladas:

```bash
git --version
az version
```

---

### Entorno opcional de PowerShell 7

Para las [siete prácticas guiadas](../practicas-az/README.md) puedes empezar con PowerShell 7 sin conexión. Para crear recursos añade el módulo Az y Bicep CLI independiente. La suscripción activa de Azure CLI y la de PowerShell se seleccionan por separado. Comprueba `Get-AzContext` antes de desplegar.

```powershell
$PSVersionTable.PSVersion
./practicas-az/Practica.ps1 nsg
```

Microsoft Learn · [Az PowerShell](https://learn.microsoft.com/en-us/powershell/azure/install-azure-powershell) · [Instalar Bicep](https://learn.microsoft.com/es-es/azure/azure-resource-manager/bicep/install)

## Paso 2 · Iniciar sesión y elegir tu suscripción de pruebas

```bash
# 1. Abre el navegador para iniciar sesión con tu cuenta de Azure
az login

# 2. Lista todas las suscripciones disponibles en tu cuenta
az account list -o table

# 3. Selecciona explícitamente tu suscripción de pruebas (reemplaza <SUBSCRIPTION_ID>)
az account set --subscription "<SUBSCRIPTION_ID>"

# 4. Verifica cuál suscripción quedó activa antes de ejecutar cualquier lab
az account show -o table
```

> 💡 **Consejo para principiantes:** Ejecuta siempre `az account show -o table` al abrir una terminal nueva. Así garantizas que no estás creando recursos en una suscripción equivocada.

---

## Paso 3 · Instalar Bicep CLI (necesario para el Módulo 03)

```bash
az bicep install
az bicep version
```

---

## Paso 4 · Buenas prácticas de seguridad y control de costos

1. **Crea una alerta de presupuesto:** En Azure Portal ve a **Cost Management + Billing → Budgets** y configura un aviso (por ejemplo al `50%` y `80%` de tu crédito). *Nota: una alerta avisa, no detiene el gasto automáticamente.*
2. **Aísla cada laboratorio:** Usa siempre un Resource Group exclusivo por práctica (ej. `rg-az104-lab-01`) y bórralo al terminar con `az group delete -n "$RG" --yes`.
3. **Nunca subas secretos a Git:** No guardes contraseñas, cadenas de conexión ni tokens en archivos versionados.
4. **Permisos:** Necesitarás rol **Contributor** para crear recursos y **User Access Administrator** (u **Owner**) para asignar roles RBAC en el Módulo 01.

---

<div align="center">

[🏠 Inicio](../README.md) · [📅 Plan de 28 días](study-plan.md) · [Módulo 01: Identidad y Gobernanza ➡️](../01-identity-and-governance/README.md)

</div>
