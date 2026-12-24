param nombre string
param ubicacion string
param subredId string
param ip string
param windows bool
param web bool
param tamano string
param conjuntoId string
param administrador string = 'operadorlab'
@secure()
param clave string

resource interfaz 'Microsoft.Network/networkInterfaces@2024-05-01' = {
  name: 'nic-${nombre}'
  location: ubicacion
  properties: {
    ipConfigurations: [
      {
        name: 'principal'
        properties: {
          subnet: { id: subredId }
          privateIPAllocationMethod: 'Static'
          privateIPAddress: ip
        }
      }
    ]
  }
}

var imagen = windows ? {
  publisher: 'MicrosoftWindowsServer'
  offer: 'WindowsServer'
  sku: '2022-datacenter'
  version: 'latest'
} : {
  publisher: 'Canonical'
  offer: '0001-com-ubuntu-server-jammy'
  sku: '22_04-lts-gen2'
  version: 'latest'
}

resource maquina 'Microsoft.Compute/virtualMachines@2024-07-01' = {
  name: nombre
  location: ubicacion
  identity: { type: 'SystemAssigned' }
  properties: {
    availabilitySet: empty(conjuntoId) ? null : { id: conjuntoId }
    hardwareProfile: { vmSize: tamano }
    storageProfile: {
      imageReference: imagen
      osDisk: {
        createOption: 'FromImage'
        managedDisk: { storageAccountType: 'StandardSSD_LRS' }
        deleteOption: 'Delete'
      }
    }
    networkProfile: {
      networkInterfaces: [
        { id: interfaz.id }
      ]
    }
    osProfile: {
      computerName: nombre
      adminUsername: administrador
      adminPassword: clave
      customData: web ? base64(loadTextContent('web.yaml')) : null
      linuxConfiguration: windows ? null : {
        disablePasswordAuthentication: false
      }
    }
  }
}
