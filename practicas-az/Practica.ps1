#requires -Version 7.0
[CmdletBinding(SupportsShouldProcess, ConfirmImpact='High')]
param(
    [Parameter(Mandatory, Position=0)]
    [ValidateSet('nsg','peering','storage','balanceador','aplicacion','bastion','monitor')]
    [string] $Practica,
    [ValidateSet('Plan','Compilar','Crear','Retirar')]
    [string] $Accion = 'Plan',
    [guid] $Suscripcion,
    [string] $Grupo,
    [string] $Region = 'eastus',
    [string] $RegionRemota = 'westus2',
    [string] $Tamano = 'Standard_D2s_v5'
)
Set-StrictMode -Version Latest
$ErrorActionPreference = 'Stop'
$Practica = $Practica.ToLowerInvariant()
$datos = Get-Content (Join-Path $PSScriptRoot 'escenarios.json') -Raw | ConvertFrom-Json
$ficha = $datos.$Practica
if ($Practica -eq 'peering' -and $Region -eq $RegionRemota) {
    throw 'El emparejamiento global necesita dos regiones distintas.'
}
if ($Grupo -and $Accion -ne 'Retirar') {
    throw 'Solo la retirada admite un grupo existente.'
}
if ($Accion -eq 'Plan') {
    Write-Host "Día $($ficha.dia) · $($ficha.objetivo)"
    Write-Host "VM de tamaño $Tamano. Salida por NAT en la red principal. Sin IP pública en las VM."
    Write-Host "Completa en el portal · $($ficha.completar)"
    Write-Host "Comprueba · $($ficha.evidencia)"
    foreach ($vm in $ficha.maquinas) {
        [pscustomobject]@{
            Equipo = $vm.nombre
            Sistema = $vm.windows ? 'Windows' : 'Linux'
            Region = $vm.red -eq 'remota' ? $RegionRemota : $Region
            Subred = $vm.red
            IP = $vm.ip
            HTTP = $vm.web
        }
    }
    return
}

if ($Accion -in 'Crear','Retirar') {
    if (!$Suscripcion -or $Suscripcion -eq [guid]::Empty) {
        throw 'Indica el ID de la suscripción de pruebas con -Suscripcion.'
    }
    $contexto = Get-AzContext
    if (!$contexto -or $contexto.Subscription.Id -ne $Suscripcion.ToString()) {
        throw 'La suscripción activa no coincide. Comprueba Get-AzContext antes de continuar.'
    }
}

$prefijo = "rg-az104-$Practica-"
if ($Accion -eq 'Retirar') {
    if ($Grupo -notmatch "^$prefijo[0-9a-f]{10}$") {
        throw 'Indica con -Grupo el nombre exacto que devolvió Crear para esta práctica.'
    }
    $rg = Get-AzResourceGroup -Name $Grupo -DefaultProfile $contexto
    if (!$rg.Tags -or $rg.Tags['Curso'] -ne 'AZ104' -or $rg.Tags['Practica'] -ne $Practica) {
        throw 'Las etiquetas del grupo no corresponden a esta práctica.'
    }
    Get-AzResource -ResourceGroupName $Grupo -DefaultProfile $contexto |
        Format-Table Name, ResourceType, Location | Out-Host
    if ($PSCmdlet.ShouldProcess("$Grupo ($Suscripcion)",'Eliminar el grupo y todos sus recursos')) {
        Remove-AzResourceGroup -Name $Grupo -DefaultProfile $contexto -Force
    }
    return
}

# El archivo ARM temporal contiene el esquema de los parámetros, nunca la contraseña.
$plantilla = Join-Path ([IO.Path]::GetTempPath()) ("az104-" + [guid]::NewGuid() + ".json")
try {
    & bicep build (Join-Path $PSScriptRoot 'main.bicep') --outfile $plantilla
    if ($LASTEXITCODE -ne 0) { throw 'No se pudo compilar la plantilla Bicep.' }
    if ($Accion -eq 'Compilar') {
        Write-Host 'Plantilla compilada localmente. No se realizó un despliegue.'
        return
    }

    $nombre = $prefijo + [guid]::NewGuid().ToString('N').Substring(0,10)
    $total = $ficha.maquinas.Count
    if (!$PSCmdlet.ShouldProcess("$nombre ($Suscripcion)", "Crear infraestructura con coste en $Region para $total VM")) { return }
    $clave = Read-Host 'Contraseña temporal exclusiva del laboratorio para operadorlab' -AsSecureString
    if ($clave.Length -lt 12 -or $clave.Length -gt 72) { throw 'Usa entre 12 y 72 caracteres.' }
    Write-Host "Grupo para la limpieza, incluso si falla el despliegue · $nombre"
    $null = New-AzResourceGroup -Name $nombre -Location $Region -DefaultProfile $contexto -Tag @{
        Curso = 'AZ104'
        Practica = $Practica
    }
    $parametros = @{
        practica = $Practica
        clave = $clave
        ubicacion = $Region
        regionRemota = $RegionRemota
        tamano = $Tamano
    }
    $resultado = New-AzResourceGroupDeployment -ResourceGroupName $nombre -Name "aula-$Practica" -DefaultProfile $contexto -TemplateFile $plantilla -TemplateParameterObject $parametros
    if ($resultado.ProvisioningState -ne 'Succeeded') { throw "Revisa las implementaciones de $nombre." }
    [pscustomobject]@{
        Grupo = $nombre
        Cuenta = $resultado.Outputs['almacenamiento'].Value
        Web = $resultado.Outputs['web'].Value
        Area = $resultado.Outputs['workspace'].Value
    }
} finally {
    if (Test-Path -LiteralPath $plantilla) {
        Remove-Item -LiteralPath $plantilla -Force -Confirm:$false -WhatIf:$false
    }
}
