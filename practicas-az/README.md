# Siete prácticas de Azure con PowerShell 7 y Bicep

[Inicio](../README.md) · [Plan de 28 días](../00-getting-started/study-plan.md) · [Mapas por presentación](../00-getting-started/temario.md) · [Retirar recursos](#limpieza)

Elige una práctica, dibuja el recorrido de la solicitud y predice dónde puede fallar. Cada ficha indica qué prepara la plantilla y qué debes configurar tú. Puedes resolver el diagnóstico y consultar su explicación sin tener una cuenta de Azure.

| Día | Práctica | Nombre para PowerShell | Evidencia que debes obtener |
| --- | --- | --- | --- |
| 9 | [Reglas de entrada](nsg.md) | `nsg` | Una conexión admitida y otra denegada por reglas distintas |
| 10 | [Dos regiones](peering.md) | `peering` | Dos vínculos conectados y una respuesta HTTP privada |
| 12 | [Acceso de subred a Storage](storage.md) | `storage` | Dos identidades con el mismo rol, solo una subred autorizada |
| 13 | [Load Balancer interno](balanceador.md) | `balanceador` | Un servidor deja de recibir conexiones nuevas al fallar el sondeo |
| 13 o repaso del 21 | [Application Gateway](aplicacion.md) | `aplicacion` | Un nombre de servidor distinto para cada ruta |
| 14–15 | [Bastion con Linux y Windows](bastion.md) | `bastion` | Sesiones SSH y RDP sin IP pública en las VM |
| 22–24 | [Supervisión de tres orígenes](monitor.md) | `monitor` | Un evento de Windows, un mensaje de Linux y una solicitud web |

## Repaso local

Desde la raíz del proyecto abre PowerShell 7 con `pwsh`. Cambia solo la primera línea para pasar a otra práctica. La opción predeterminada lee [los escenarios](escenarios.json) y muestra los equipos, la región y las direcciones privadas. Funciona sin el módulo Az y sin conexión.

```powershell
$practica = 'nsg'
./practicas-az/Practica.ps1 $practica | Format-Table
```

Para revisar el despliegue abre [main.bicep](main.bicep) y [maquina.bicep](maquina.bicep). La compilación comprueba la plantilla común a los siete escenarios. Requiere el comando independiente `bicep` en el PATH. No comprueba cuotas ni permisos en Azure.

```powershell
bicep --version
./practicas-az/Practica.ps1 $practica -Accion Compilar
```

## Preparar Azure

> [!WARNING]
> **Crear genera cargos.** Cada práctica despliega dos o tres VM, discos, una IP pública de salida y una puerta de enlace NAT en la red principal. El escenario de supervisión también crea un plan B1, una aplicación y un área de Log Analytics. El balanceador, Application Gateway y Bastion se agregan manualmente en su práctica. Presupuesta el uso y elimina cada grupo antes de iniciar el siguiente. Detener las VM deja otros recursos facturables.

1. Usa una suscripción de pruebas y comprueba cuotas, regiones, tamaños y permisos de creación y eliminación. La práctica de Storage requiere permiso para asignar roles de datos. Usa una cuenta de laboratorio vacía.
2. Necesitas [PowerShell y Az](https://learn.microsoft.com/en-us/powershell/azure/install-azure-powershell) con Az.Accounts, Az.Resources, Az.Network y Az.Compute, y [Bicep CLI](https://learn.microsoft.com/es-es/azure/azure-resource-manager/bicep/install). La copia administrada por Azure CLI puede no estar en el PATH. Usa una terminal de PowerShell 7 desde la raíz del proyecto.
3. Elige la práctica en la tabla. Si has cerrado la terminal, recupera el nombre del grupo desde el portal para poder [retirarlo](#limpieza).

```powershell
Get-Command bicep, Connect-AzAccount, New-AzResourceGroupDeployment, Invoke-AzVMRunCommand
Connect-AzAccount
$sub = [guid](Read-Host 'ID de la suscripción de pruebas')
Set-AzContext -SubscriptionId $sub.ToString()
Get-AzContext | Select-Object Account, Subscription, Tenant
$practica = 'nsg'
./practicas-az/Practica.ps1 $practica -Accion Crear -Suscripcion $sub -WhatIf
```

`-WhatIf` comprueba el contexto, compila y muestra la acción prevista en PowerShell. Para conocer las diferencias entre recursos de Azure consulta [What-if de Resource Manager](https://learn.microsoft.com/es-es/azure/azure-resource-manager/bicep/deploy-what-if).

## Crear una práctica

Ejecuta el bloque una vez por escenario. Cada ejecución crea un grupo distinto. El script solicita confirmación y una contraseña temporal para la cuenta local `operadorlab`. Usa de 12 a 72 caracteres, con mayúsculas, minúsculas, números y símbolos. Evita datos personales, nombres de equipo y contraseñas reutilizadas.

```powershell
$lab = ./practicas-az/Practica.ps1 $practica -Accion Crear -Suscripcion $sub
$lab | Format-List
$grupo = $lab.Grupo
```

Guarda el nombre del grupo que se muestra antes del despliegue. Si falla una implementación, revisa **Grupo de recursos → Implementaciones** y retira los recursos parciales. Para adaptar la capacidad puedes añadir `-Region eastus2 -RegionRemota westus2 -Tamano Standard_D2s_v5`. Comprueba que el tamaño sea compatible con la imagen y la región.

Las VM tienen direcciones privadas y una identidad administrada de sistema. La [puerta de enlace NAT](https://learn.microsoft.com/es-es/azure/nat-gateway/nat-overview) permite salida desde las subredes de trabajo de la red principal. El servidor remoto del emparejamiento solo necesita la red privada. Los servidores HTTP arrancan mediante [cloud-init](https://learn.microsoft.com/es-es/azure/virtual-machines/linux/tutorial-automate-vm-deployment) con una página de prueba que contiene el nombre del equipo. No introduzcas datos reales.

### Ejecutar comprobaciones en Linux

Define esta función en la misma sesión para los ejercicios que usan `Probar-Linux`. Envía el comando al agente de la VM y muestra el resultado. Espera a que termine la inicialización antes de evaluar HTTP. Si falla la ejecución, revisa el agente y su conectividad de salida antes de diagnosticar el servicio.

```powershell
function Probar-Linux {
    param([string]$Equipo, [string]$Orden)
    $respuesta = Invoke-AzVMRunCommand -ResourceGroupName $grupo -VMName $Equipo -CommandId RunShellScript -ScriptString $Orden
    $respuesta.Value.Message
}
```

## Limpieza

Retira los recursos antes de cambiar de práctica. Si se interrumpió la sesión, vuelve a seleccionar la suscripción y asigna a `$grupo` el nombre exacto que guardaste y a `$practica` el identificador de la tabla. Revisa que el inventario completo pertenezca al ejercicio. Si agregaste reglas o grupos de acciones en otros grupos, retíralos por separado.

```powershell
./practicas-az/Practica.ps1 $practica -Accion Retirar -Suscripcion $sub -Grupo $grupo -WhatIf
./practicas-az/Practica.ps1 $practica -Accion Retirar -Suscripcion $sub -Grupo $grupo
Get-AzResourceGroup | Where-Object ResourceGroupName -eq $grupo
```

El script comprueba el nombre, las etiquetas y la suscripción antes de solicitar confirmación. La última consulta debe quedar vacía al terminar. Si sigue apareciendo el grupo, revisa el estado de la eliminación y los bloqueos.

**Microsoft Learn** · [Contexto](https://learn.microsoft.com/en-us/powershell/module/az.accounts/get-azcontext) · [Despliegue](https://learn.microsoft.com/en-us/powershell/module/az.resources/new-azresourcegroupdeployment) · [Ejecutar comandos](https://learn.microsoft.com/en-us/powershell/module/az.compute/invoke-azvmruncommand) · [Eliminar grupos](https://learn.microsoft.com/en-us/powershell/module/az.resources/remove-azresourcegroup)
