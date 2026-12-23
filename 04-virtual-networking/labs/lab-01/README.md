# Lab 01 — VNet y NSG

> 🧭 **Navegación:** [🏠 Inicio](../../../README.md) · [↩️ Módulo 04](../../README.md) · [Lab 02 ➡️](../lab-02/README.md)
Objetivo: practicar VNet y NSG y verificar el resultado. Duración: 30–45 minutos. Requiere Azure CLI y permisos sobre un grupo de pruebas. Puede generar cargos.

## Preparación
Ejecuta desde este directorio. Usa un grupo nuevo y exclusivo; si ya existe, cambia el nombre.
```bash
RG=rg-az104-lab-04
LOCATION=eastus
az group create -n "$RG" -l "$LOCATION"
```
## Implementación y validación
```bash
az network vnet create -g "$RG" -n vnet-lab --address-prefixes 10.10.0.0/16 --subnet-name web --subnet-prefixes 10.10.1.0/24
az network nsg create -g "$RG" -n nsg-web
az network vnet subnet update -g "$RG" --vnet-name vnet-lab -n web --network-security-group nsg-web
az network vnet subnet show -g "$RG" --vnet-name vnet-lab -n web --query networkSecurityGroup.id
```
Comprueba que la salida corresponde al recurso creado. Si falla, revisa suscripción, permisos, políticas y disponibilidad regional. En Azure Portal localiza el grupo y revisa los recursos.
## Limpieza
Confirma que el grupo contiene únicamente recursos de esta práctica.
```bash
az group delete -n "$RG" --yes
```
## Autoevaluación
¿Una conexión de peering es transitiva?

Respuesta: No, requiere configuración adicional de enrutamiento.
