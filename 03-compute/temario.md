# Cómputo y automatización · Mapas del temario

[Comparación con las diapositivas](../00-getting-started/temario.md) · [Resumen del área](README.md) · [Mapas diarios](mapas.md)

[M3 · Herramientas y plantillas de Azure](#m3) · [Dos preguntas](#casos-m3)

[M8 · Tamaño, acceso y escalado de VM](#m8) · [Dos preguntas](#casos-m8)

[M9 · App Service y contenedores](#m9) · [Dos preguntas](#casos-m9)

Elige una respuesta por caso antes de desplegar la solución. Los ejercicios son originales y las referencias técnicas proceden de Microsoft Learn.

## M3

### Herramientas y plantillas de Azure

[Día 17](mapas.md#día-17) · [Abrir SVG](../assets/mapas/temario-03.svg) · [Practicar](#casos-m3)

**Práctica guiada** · [PowerShell y Bicep](../practicas-az/README.md)

**El mismo despliegue debe funcionar en pruebas y producción. ¿Qué cambia por entorno y qué se reutiliza?**

**Acceso.** Azure Resource Manager procesa las operaciones de administración del portal, CLI y PowerShell. Cloud Shell proporciona Bash o PowerShell desde el navegador. Contrasta la suscripción y el inquilino con `az account show` en CLI o `Get-AzContext` en PowerShell. No presupongas que dos sesiones usan la misma suscripción.

**Lectura de una plantilla.** En ARM JSON, `$schema` identifica el esquema y `contentVersion` la versión de la plantilla. `parameters` recibe entradas, `variables` calcula valores, `resources` declara el estado y `outputs` devuelve resultados. Revisa las dependencias de recursos antes de separar despliegues en módulos Bicep o plantillas vinculadas. Una plantilla de inicio rápido sigue requiriendo revisar nombres, ámbito, permisos y costo.

**Práctica sin desplegar.** En [main.bicep](labs/lab-01/main.bicep) identifica el parámetro `location`, el nombre simbólico `vnet` y la salida `vnetId`. Si solo cambias el nombre simbólico y sus referencias, el nombre de Azure sigue siendo `vnet-bicep-lab`.

![Mapa mental M3 · Herramientas y plantillas de Azure](../assets/mapas/temario-03.svg)

<!-- repaso:s03 -->

| Sección ARM | Función | Ejemplo |
| --- | --- | --- |
| parameters | Recibe valores externos | Región de cada entorno |
| variables | Calcula valores internos | Nombre con prefijo del proyecto |
| resources | Describe lo que se implementa | Red virtual y subredes |
| outputs | Devuelve resultados | Identificador de la red creada |

> [!TIP]
> La salida publica un resultado del despliegue. Para reutilizar la plantilla entre entornos, cambia las entradas y evita secretos en las salidas.

#### Claves de examen: Modos de despliegue, `what-if` y Bicep

| Concepto / Comando | Qué hace en Azure / En qué se diferencia |
| :--- | :--- |
| **`--mode Incremental`** *(predeterminado)* | Crea o actualiza los recursos declarados en la plantilla **sin borrar** otros recursos existentes en el Resource Group. |
| **`--mode Complete`** | Deja el Resource Group **exactamente** como dice la plantilla: **elimina** los recursos existentes que no estén declarados en ella. |
| **`az deployment group what-if`** | Previsualiza los cambios (`Create`, `Modify`, `Delete`, `NoChange`) **sin aplicar** modificaciones ni desplegar recursos. |
| **`az deployment group create`** | Despliega en un **Resource Group** (`az deployment sub create` se usa para ámbito de **suscripción**). |
| **`dependsOn` / referencia simbólica** | En Bicep, referenciar `vnet.id` crea una dependencia **implícita** automática; en ARM JSON o cuando no hay referencia directa se declara `dependsOn` explícitamente. |
| **Archivos de parámetros** | Separan valores por entorno: `main.bicepparam` (Bicep) o `parameters.json` (ARM JSON). |
| **`az bicep build`** / **`decompile`** | `build` convierte `.bicep → .json` (ARM) y `decompile` convierte `.json → .bicep`. |

```bash
# Previsualizar cambios (sin desplegar) antes de aplicar una plantilla
az deployment group what-if \
  --resource-group rg-az104-lab \
  --template-file main.bicep \
  --mode Incremental

# Compilar Bicep a ARM JSON o convertir un ARM JSON a Bicep
az bicep build --file main.bicep
az bicep decompile --file template.json
```

**Microsoft Learn**

- Herramientas · [Cloud Shell](https://learn.microsoft.com/es-es/azure/cloud-shell/overview) · [Resource Manager](https://learn.microsoft.com/es-es/azure/azure-resource-manager/management/overview) · [PowerShell](https://learn.microsoft.com/es-es/powershell/azure/get-started-azureps) · [Azure CLI](https://learn.microsoft.com/es-es/cli/azure/get-started-with-azure-cli) · [Get-AzContext](https://learn.microsoft.com/es-es/powershell/module/az.accounts/get-azcontext)
- Plantillas · [Sintaxis ARM](https://learn.microsoft.com/es-es/azure/azure-resource-manager/templates/syntax) · [Plantillas vinculadas](https://learn.microsoft.com/es-es/azure/azure-resource-manager/templates/linked-templates) · [Bicep](https://learn.microsoft.com/es-es/azure/azure-resource-manager/bicep/overview) · [Plantillas de inicio rápido](https://learn.microsoft.com/es-es/azure/azure-resource-manager/templates/quickstart-create-templates-use-the-portal)

### Casos M3

**Caso 1 · Nombre por entorno**

Una plantilla debe recibir el nombre del entorno en cada ejecución sin editar el archivo y combinarlo con un prefijo fijo. ¿Dónde declaras la entrada que proporciona el operador?

- **A.** parameters
- **B.** variables
- **C.** outputs
- **D.** contentVersion

<details>
<summary><img src="../assets/botones/pill-desplegar.svg" height="20" align="absmiddle" alt="Desplegar" /> &nbsp;<b>Ver respuesta y explicación de las cuatro opciones</b></summary>

**Respuesta correcta · A**

Permite entregar un valor distinto en cada implementación.

**Por qué se descartan las demás opciones**

- **B.** Puede calcular el nombre a partir de la entrada, pero no sustituye al parámetro externo.
- **C.** Devuelve valores una vez procesada la implementación.
- **D.** Identifica la versión del contenido de la plantilla.

Microsoft Learn · [Sintaxis ARM](https://learn.microsoft.com/es-es/azure/azure-resource-manager/templates/syntax) · [Bicep](https://learn.microsoft.com/es-es/azure/azure-resource-manager/bicep/overview)

</details>

**Caso 2 · Contexto antes de ejecutar**

Una operadora abre PowerShell en Cloud Shell y debe comprobar el inquilino y la suscripción activos sin cambiarlos. ¿Qué instrucción de Azure PowerShell utiliza?

- **A.** Set-AzContext
- **B.** Get-AzResourceGroup
- **C.** Get-AzContext
- **D.** Connect-AzAccount

<details>
<summary><img src="../assets/botones/pill-desplegar.svg" height="20" align="absmiddle" alt="Desplegar" /> &nbsp;<b>Ver respuesta y explicación de las cuatro opciones</b></summary>

**Respuesta correcta · C**

Devuelve el contexto activo con la cuenta, la suscripción y el inquilino.

**Por qué se descartan las demás opciones**

- **A.** Se utiliza para seleccionar o cambiar el contexto.
- **B.** Enumera grupos y no identifica directamente los dos valores del contexto.
- **D.** Inicia autenticación cuando el objetivo es inspeccionar una sesión ya abierta.

Microsoft Learn · [Cloud Shell](https://learn.microsoft.com/es-es/azure/cloud-shell/overview) · [PowerShell](https://learn.microsoft.com/es-es/powershell/azure/get-started-azureps) · [Get-AzContext](https://learn.microsoft.com/es-es/powershell/module/az.accounts/get-azcontext)

</details>

[Volver a M3](#m3) · [Todas las presentaciones](../00-getting-started/temario.md) · [Más casos](../07-practice-exams/README.md#preguntas-por-mapa)

---

## M8

### Tamaño, acceso y escalado de VM

[Día 15](mapas.md#día-15) · [Día 16](mapas.md#día-16) · [Abrir SVG](../assets/mapas/temario-08.svg) · [Practicar](#casos-m8)

**Práctica guiada** · [Bastion](../practicas-az/bastion.md) · [Load Balancer](../practicas-az/balanceador.md)

**La aplicación se ralentiza todos los días a las 9. ¿Falta memoria, rendimiento de disco o número de instancias?**

**Dimensionamiento.** En IaaS el equipo administra el sistema operativo invitado, los parches y las aplicaciones. Compara familias de uso general, optimizadas para proceso y optimizadas para memoria. Para E/S revisa tanto los límites del disco como los de la VM. Las IOPS cuentan operaciones por segundo y los MB/s miden caudal. Si la VM admite 5 000 IOPS sin caché y el disco 8 000, el límite sostenido de ese camino es como máximo 5 000 sin ráfagas.

**Acceso.** Antes de crear desde el portal, CLI o PowerShell, verifica imagen, tamaño, subred, autenticación y permisos. Para administrar por SSH o RDP sin IP pública en la VM, usa Bastion con conectividad privada al destino. Revisa las reglas de red hasta el puerto correspondiente.

**Disponibilidad y demanda.** Un conjunto de disponibilidad distribuye VM entre dominios de error y actualización. Las zonas aíslan ubicaciones físicas dentro de una región. En un conjunto de escalado (VMSS) define mínimo, máximo y capacidad predeterminada. Si el pico es previsible, programa un perfil antes de la apertura. Si varía, usa métricas, umbrales separados para subir y bajar y un período de enfriamiento.

![Mapa mental M8 · Tamaño, acceso y escalado de VM](../assets/mapas/temario-08.svg)

<!-- repaso:s08 -->

| Requisito | Mecanismo | Qué cambia |
| --- | --- | --- |
| Más RAM por servidor | Escalado vertical | Tamaño de la VM |
| Más servidores | Escalado horizontal | Número de instancias |
| Pico a hora fija | Perfil programado | Capacidad antes de la demanda |
| Demanda variable | Regla basada en métricas | Instancias según el umbral |

> [!TIP]
> Si cada instancia necesita más memoria, revisa el tamaño. Si el trabajo se puede repartir, calcula cuántas instancias admite el perfil.

**Microsoft Learn**

- Capacidad · [Familias de VM](https://learn.microsoft.com/es-es/azure/virtual-machines/sizes/overview) · [Discos](https://learn.microsoft.com/es-es/azure/virtual-machines/managed-disks-overview) · [Tipos de disco](https://learn.microsoft.com/es-es/azure/virtual-machines/disks-types) · [Rendimiento de discos](https://learn.microsoft.com/es-es/azure/virtual-machines/disks-performance)
- Administración · [Responsabilidad compartida](https://learn.microsoft.com/es-es/azure/security/fundamentals/shared-responsibility) · [VM con PowerShell](https://learn.microsoft.com/es-es/azure/virtual-machines/windows/quick-create-powershell) · [Azure Bastion](https://learn.microsoft.com/es-es/azure/bastion/bastion-overview)
- Disponibilidad y escalado · [Disponibilidad](https://learn.microsoft.com/es-es/azure/virtual-machines/availability) · [Escalado de VMSS](https://learn.microsoft.com/es-es/azure/virtual-machine-scale-sets/virtual-machine-scale-sets-autoscale-overview) · [Reglas de escalado](https://learn.microsoft.com/es-es/azure/azure-monitor/autoscale/autoscale-best-practices)

### Casos M8

**Caso 1 · Inicio de la jornada**

Una web usa entre 2 y 12 instancias. Cada lunes a las 8 debe tener al menos 8 listas. Aprovisionarlas tarda varios minutos y a las 7 la CPU suele estar inactiva. ¿Qué estrategia anticipa el pico sin mantener 8 toda la semana?

- **A.** Escalar solo cuando la CPU supere el 80 %
- **B.** Cambiar el máximo del perfil a 8
- **C.** Fijar 8 como mínimo permanente
- **D.** Programar un perfil con mínimo 8 antes de la apertura

<details>
<summary><img src="../assets/botones/pill-desplegar.svg" height="20" align="absmiddle" alt="Desplegar" /> &nbsp;<b>Ver respuesta y explicación de las cuatro opciones</b></summary>

**Respuesta correcta · D**

Eleva el mínimo con antelación y permite volver al perfil habitual al finalizar el período.

**Por qué se descartan las demás opciones**

- **A.** El aumento empezaría al llegar la carga y las instancias tardarían en estar listas.
- **B.** El máximo limita el crecimiento y no fuerza un mínimo de 8.
- **C.** Mantendría esa capacidad incluso fuera del período solicitado.

Microsoft Learn · [Escalado de VMSS](https://learn.microsoft.com/es-es/azure/virtual-machine-scale-sets/virtual-machine-scale-sets-autoscale-overview) · [Reglas de escalado](https://learn.microsoft.com/es-es/azure/azure-monitor/autoscale/autoscale-best-practices)

</details>

**Caso 2 · Límite de almacenamiento**

Una VM admite 6 000 IOPS de disco sin caché. Su único disco de datos admite 10 000. La aplicación requiere 8 000 sostenidas sin caché y no hay ráfagas ni otros límites activos. ¿Qué cambio elimina el cuello de botella conocido?

- **A.** Subir el disco a 15 000 IOPS
- **B.** Agregar otro disco idéntico y repartir los datos
- **C.** Elegir un tamaño de VM con al menos 8 000 IOPS sin caché
- **D.** Mover la VM a otra zona con el mismo tamaño

<details>
<summary><img src="../assets/botones/pill-desplegar.svg" height="20" align="absmiddle" alt="Desplegar" /> &nbsp;<b>Ver respuesta y explicación de las cuatro opciones</b></summary>

**Respuesta correcta · C**

El disco ya admite la demanda. Cambiar el tamaño corrige el límite inferior de la VM.

**Por qué se descartan las demás opciones**

- **A.** La VM seguiría limitando la ruta a 6 000 IOPS.
- **B.** Ambos discos compartirían el límite agregado de la misma VM.
- **D.** La zona cambia la ubicación física sin aumentar el límite del tamaño.

Microsoft Learn · [Discos](https://learn.microsoft.com/es-es/azure/virtual-machines/managed-disks-overview) · [Rendimiento de discos](https://learn.microsoft.com/es-es/azure/virtual-machines/disks-performance)

</details>

[Volver a M8](#m8) · [Todas las presentaciones](../00-getting-started/temario.md) · [Más casos](../07-practice-exams/README.md#preguntas-por-mapa)

---

## M9

### App Service y contenedores

[Día 18](mapas.md#día-18) · [Día 19](mapas.md#día-19) · [Día 20](mapas.md#día-20) · [Abrir SVG](../assets/mapas/temario-09.svg) · [Practicar](#casos-m9)

**Práctica guiada** · [Supervisión de VM y web](../practicas-az/monitor.md)

**Un sitio ya responde por su nombre de Azure. ¿Qué falta para servir un dominio propio por HTTPS y probar versiones antes de publicarlas?**

**Plan y aplicación.** El plan determina recursos, región y funcionalidades disponibles. Las aplicaciones que lo comparten compiten por esa capacidad. Comprueba si el nivel admite las ranuras y copias que necesitas. En una canalización de integración y entrega continuas despliega en una ranura de prueba, valida y realiza el intercambio. Marca como específicos de ranura los valores que deban permanecer en el entorno.

**Dominios y seguridad.** Para el dominio raíz suele usarse A hacia la IP de entrada. Para un subdominio se recomienda CNAME hacia el nombre predeterminado. Verifica la propiedad mediante el registro TXT de validación asuid que indique el portal, agrega el nombre y vincula un certificado válido. La autenticación integrada controla quién inicia sesión. Programa y prueba la restauración de copias por separado.

**Contenedores.** Un grupo de Azure Container Instances (ACI) comparte ciclo de vida, red y recursos asignados. Dos contenedores Linux del mismo grupo pueden comunicarse por localhost en puertos distintos y montar un volumen común. Para escalar réplicas de una aplicación según una cola, evalúa una regla de escalado en Azure Container Apps.

![Mapa mental M9 · App Service y contenedores](../assets/mapas/temario-09.svg)

<!-- repaso:s09 -->

| Objetivo | Configuración | Qué compruebas |
| --- | --- | --- |
| Dirigir un subdominio | Registro CNAME | Nombre de destino |
| Validar propiedad | Registro TXT de validación | Identificador asignado por Azure |
| Ofrecer HTTPS | Certificado y enlace TLS | Cobertura del nombre personalizado |
| Identificar usuarios | Autenticación integrada | Proveedor de identidad |

> [!TIP]
> Separa cuatro comprobaciones para un dominio propio. Revisa la resolución, la propiedad, el certificado vinculado y el inicio de sesión.

**Microsoft Learn**

- Plan y publicación · [Planes](https://learn.microsoft.com/es-es/azure/app-service/overview-hosting-plans) · [Copias de la aplicación](https://learn.microsoft.com/es-es/azure/app-service/manage-backup) · [Ranuras](https://learn.microsoft.com/es-es/azure/app-service/deploy-staging-slots)
- Acceso web · [Dominios personalizados](https://learn.microsoft.com/es-es/azure/app-service/app-service-web-tutorial-custom-domain) · [Enlaces TLS](https://learn.microsoft.com/es-es/azure/app-service/configure-ssl-bindings) · [Autenticación integrada](https://learn.microsoft.com/es-es/azure/app-service/overview-authentication-authorization)
- Contenedores · [Grupos de contenedores](https://learn.microsoft.com/es-es/azure/container-instances/container-instances-container-groups) · [Servicios de contenedores](https://learn.microsoft.com/es-es/azure/container-apps/compare-options) · [Escalado de Container Apps](https://learn.microsoft.com/es-es/azure/container-apps/scale-app)

### Casos M9

**Caso 1 · El dominio ya resuelve**

La aplicación tiene agregado www.contoso.com y el CNAME es correcto. Ya importaste un certificado válido para ese nombre, pero aún no lo has asociado. ¿Qué falta?

- **A.** Vincular el certificado a www.contoso.com
- **B.** Volver a crear el TXT de validación
- **C.** Cambiar el CNAME por un registro A
- **D.** Activar autenticación con Entra ID

<details>
<summary><img src="../assets/botones/pill-desplegar.svg" height="20" align="absmiddle" alt="Desplegar" /> &nbsp;<b>Ver respuesta y explicación de las cuatro opciones</b></summary>

**Respuesta correcta · A**

El enlace TLS asocia el nombre personalizado al certificado que debe presentar la aplicación.

**Por qué se descartan las demás opciones**

- **B.** Sirve para demostrar la propiedad y el nombre ya está agregado.
- **C.** Cambiar la resolución no vincula el certificado importado.
- **D.** El inicio de sesión de usuarios no configura el certificado del dominio.

Microsoft Learn · [Dominios personalizados](https://learn.microsoft.com/es-es/azure/app-service/app-service-web-tutorial-custom-domain) · [Enlaces TLS](https://learn.microsoft.com/es-es/azure/app-service/configure-ssl-bindings) · [Autenticación integrada](https://learn.microsoft.com/es-es/azure/app-service/overview-authentication-authorization)

</details>

**Caso 2 · Un contenedor auxiliar**

Dos contenedores Linux deben arrancar y terminar juntos en ACI. El segundo consume datos del primero a través de localhost y ambos usan un volumen compartido. ¿Cómo los despliegas?

- **A.** En grupos distintos de la misma subred
- **B.** En un único grupo con puertos distintos y el volumen montado en ambos
- **C.** En dos grupos con el mismo nombre DNS
- **D.** En dos aplicaciones independientes de Container Apps

<details>
<summary><img src="../assets/botones/pill-desplegar.svg" height="20" align="absmiddle" alt="Desplegar" /> &nbsp;<b>Ver respuesta y explicación de las cuatro opciones</b></summary>

**Respuesta correcta · B**

Los contenedores comparten red y ciclo de vida y pueden montar el mismo volumen.

**Por qué se descartan las demás opciones**

- **A.** Cada grupo tiene su propia red local. La subred no unifica localhost.
- **C.** El nombre DNS no crea un espacio de red local común.
- **D.** Esas aplicaciones escalan por separado y no forman el grupo ACI solicitado.

Microsoft Learn · [Grupos de contenedores](https://learn.microsoft.com/es-es/azure/container-instances/container-instances-container-groups) · [Servicios de contenedores](https://learn.microsoft.com/es-es/azure/container-apps/compare-options) · [Escalado de Container Apps](https://learn.microsoft.com/es-es/azure/container-apps/scale-app)

</details>

[Volver a M9](#m9) · [Todas las presentaciones](../00-getting-started/temario.md) · [Más casos](../07-practice-exams/README.md#preguntas-por-mapa)
