# Administrar Linux y Windows con Bastion

[Prácticas y requisitos](README.md) · [Repasar M8](../03-compute/temario.md#m8) · [Preguntas de examen](../03-compute/temario.md#casos-m8) · [Limpieza](README.md#limpieza)

**Día 14–15** · Abrir SSH y RDP en dos sistemas operativos por IP privada.

**Recorrido** · Navegador → HTTPS 443 → Bastion → `linux 10.81.1.4:22` o `windows 10.81.2.5:3389`. Las dos VM están en subredes distintas. La plantilla reserva `AzureBastionSubnet 10.81.3.0/26`.

Para resolver el caso sin desplegar, ejecuta `./practicas-az/Practica.ps1 bastion` o lee el esquema. Para la práctica en Azure, usa `$practica = 'bastion'` en la [guía de preparación](README.md#preparar-azure) y completa la [creación del entorno](README.md#crear-una-práctica).

## Configuración y comprobación

1. Revisa las dos interfaces y confirma que solo tienen IP privada. Identifica la IP de la puerta de enlace NAT y explica por qué no acepta sesiones administrativas entrantes.
2. En **Bastion → Crear** usa la red `red-aula` y la subred reservada. Para este ejercicio elige una implementación dedicada Basic o Standard, con una IP pública Standard estática nueva y en el mismo grupo. La subred debe quedar dedicada al servicio.
3. Desde **Conectar → Bastion** en cada VM, usa `operadorlab` y la contraseña temporal que elegiste. Abre una sesión SSH en Linux y una sesión RDP en Windows. Evita exponer los puertos 22 y 3389 a Internet.
4. En Linux ejecuta `hostname` y `ip -brief address`. En Windows abre PowerShell y ejecuta `hostname` y `Get-NetIPConfiguration`. Compara los resultados con las IP privadas del esquema.
5. Si funciona solo uno de los destinos, revisa las reglas efectivas de cada subred e interfaz, el puerto y el servicio del sistema invitado. Cierra las dos sesiones y elimina los recursos del ejercicio.

**Resultado esperado** · Cada sesión devuelve el nombre de la máquina esperada.

<details>
<summary><img src="../assets/botones/pill-desplegar.svg" height="20" align="absmiddle" alt="Desplegar" /> &nbsp;<b><b>Diagnóstico · ¿Es suficiente permitir TCP 443 en las VM de destino?</b></b></summary>

El navegador usa HTTPS con Bastion. Desde la subred de Bastion hacia cada VM se necesita permitir el puerto del servicio de destino. Si asocias un NSG a la subred de Bastion, comprueba también todas las reglas de administración, comunicación interna y salida del servicio.

</details>

[Retirar los recursos de esta práctica](README.md#limpieza)

Microsoft Learn · [Implementar Bastion](https://learn.microsoft.com/es-es/azure/bastion/quickstart-host-portal) · [Reglas de red](https://learn.microsoft.com/es-es/azure/bastion/bastion-nsg) · [NAT de salida](https://learn.microsoft.com/es-es/azure/nat-gateway/nat-overview)
