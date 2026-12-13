param location string = resourceGroup().location
resource vnet 'Microsoft.Network/virtualNetworks@2023-09-01' = {
  name: 'vnet-bicep-lab'
  location: location
  properties: {
    addressSpace: { addressPrefixes: ['10.20.0.0/16'] }
  }
}
output vnetId string = vnet.id
