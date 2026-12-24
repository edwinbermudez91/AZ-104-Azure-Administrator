@allowed([
  'nsg'
  'peering'
  'storage'
  'balanceador'
  'aplicacion'
  'bastion'
  'monitor'
])
param practica string
param ubicacion string = resourceGroup().location
param regionRemota string = 'westus2'
param tamano string = 'Standard_D2s_v5'
@secure()
param clave string

var escenarios = loadJsonContent('escenarios.json')
var equipos = escenarios[practica].maquinas
var sufijo = uniqueString(resourceGroup().id)

// La salida explícita permite que el agente de VM devuelva los resultados de Run Command.
resource salida 'Microsoft.Network/publicIPAddresses@2024-05-01' = {
  name: 'ip-salida'
  location: ubicacion
  sku: { name: 'Standard' }
  properties: { publicIPAllocationMethod: 'Static' }
}

resource nat 'Microsoft.Network/natGateways@2024-05-01' = {
  name: 'nat-aula'
  location: ubicacion
  sku: { name: 'Standard' }
  properties: {
    publicIpAddresses: [
      { id: salida.id }
    ]
  }
}

resource nsg 'Microsoft.Network/networkSecurityGroups@2024-05-01' = if (practica == 'nsg') {
  name: 'nsg-destino'
  location: ubicacion
}

var subredes = [
  {
    name: 'origen'
    properties: {
      addressPrefix: '10.81.1.0/24'
      defaultOutboundAccess: false
      natGateway: { id: nat.id }
    }
  }
  {
    name: 'destino'
    properties: {
      addressPrefix: '10.81.2.0/24'
      defaultOutboundAccess: false
      natGateway: { id: nat.id }
      networkSecurityGroup: practica == 'nsg' ? { id: nsg.id } : null
    }
  }
]
var reservadas = practica == 'bastion' ? [
  {
    name: 'AzureBastionSubnet'
    properties: { addressPrefix: '10.81.3.0/26' }
  }
] : practica == 'aplicacion' ? [
  {
    name: 'entrada'
    properties: { addressPrefix: '10.81.3.0/24' }
  }
] : []

resource local 'Microsoft.Network/virtualNetworks@2024-05-01' = {
  name: 'red-aula'
  location: ubicacion
  properties: {
    addressSpace: { addressPrefixes: ['10.81.0.0/16'] }
    subnets: concat(subredes, reservadas)
  }
}

// El servidor remoto publica la página desde cloud-init sin descargar paquetes.
resource remota 'Microsoft.Network/virtualNetworks@2024-05-01' = if (practica == 'peering') {
  name: 'red-remota'
  location: regionRemota
  properties: {
    addressSpace: { addressPrefixes: ['10.82.0.0/16'] }
    subnets: [
      {
        name: 'remota'
        properties: {
          addressPrefix: '10.82.1.0/24'
          defaultOutboundAccess: false
        }
      }
    ]
  }
}

resource conjunto 'Microsoft.Compute/availabilitySets@2024-07-01' = if (practica == 'balanceador') {
  name: 'conjunto-web'
  location: ubicacion
  sku: { name: 'Aligned' }
  properties: {
    platformFaultDomainCount: 2
    platformUpdateDomainCount: 3
  }
}

module nodos 'maquina.bicep' = [for equipo in equipos: {
  name: 'vm-${equipo.nombre}'
  params: {
    nombre: equipo.nombre
    ubicacion: equipo.red == 'remota' ? regionRemota : ubicacion
    subredId: equipo.red == 'remota' ? '${remota.id}/subnets/remota' : '${local.id}/subnets/${equipo.red}'
    ip: equipo.ip
    windows: equipo.windows
    web: equipo.web
    tamano: tamano
    conjuntoId: practica == 'balanceador' && equipo.web ? conjunto.id : ''
    clave: clave
  }
}]

resource cuenta 'Microsoft.Storage/storageAccounts@2023-05-01' = if (practica == 'storage') {
  name: 'datos${sufijo}'
  location: ubicacion
  kind: 'StorageV2'
  sku: { name: 'Standard_LRS' }
  properties: {
    allowBlobPublicAccess: false
    allowSharedKeyAccess: false
    minimumTlsVersion: 'TLS1_2'
    supportsHttpsTrafficOnly: true
    publicNetworkAccess: 'Enabled'
    networkAcls: { defaultAction: 'Allow' }
  }
}

resource area 'Microsoft.OperationalInsights/workspaces@2023-09-01' = if (practica == 'monitor') {
  name: 'logs-${sufijo}'
  location: ubicacion
  properties: {
    sku: { name: 'PerGB2018' }
    retentionInDays: 30
  }
}

resource plan 'Microsoft.Web/serverfarms@2023-12-01' = if (practica == 'monitor') {
  name: 'plan-aula'
  location: ubicacion
  sku: {
    name: 'B1'
    capacity: 1
  }
}

resource sitio 'Microsoft.Web/sites@2023-12-01' = if (practica == 'monitor') {
  name: 'web-${sufijo}'
  location: ubicacion
  properties: {
    serverFarmId: plan.id
    httpsOnly: true
    siteConfig: {
      ftpsState: 'Disabled'
      httpLoggingEnabled: true
      minTlsVersion: '1.2'
    }
  }
}

output maquinas array = equipos
output almacenamiento string = practica == 'storage' ? cuenta.name : ''
output web string = practica == 'monitor' ? 'https://${sitio!.properties.defaultHostName}' : ''
output workspace string = practica == 'monitor' ? area.name : ''
