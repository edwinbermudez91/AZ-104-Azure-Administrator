# Redes virtuales en mapas

[Plan de 28 días](../00-getting-started/mapas-mentales.md) · [Mapa del módulo 04](../assets/mapas/modulo-04.svg) · [Volver al módulo](README.md)

**¿A qué IP va la solicitud, por dónde pasa y qué regla la deja entrar?**

Intenta resolver el caso con un dibujo antes de abrir el modelo. Después, corrige una relación y prueba la variante.

## Día 8

### Red virtual, subredes e IP

**Mapa de ubicación**

Dibuja una red virtual (VNet) con dos subredes. Coloca una máquina virtual (VM) en cada una y escribe sus direcciones privadas.

**Resuelve el caso**

Dos VM de la misma VNet necesitan comunicarse entre subredes. ¿Es obligatorio asignarles direcciones IP públicas?

<details>
<summary>Ver el mapa mental y comprobar mi respuesta</summary>

![Mapa mental de Red virtual, subredes e IP](../assets/mapas/dia-08.svg)

[Abrir el mapa del día 8 a tamaño completo](../assets/mapas/dia-08.svg)

**Pueden usar sus IP privadas.** Azure proporciona rutas entre subredes de la VNet. Revisa que las rutas efectivas y las reglas de seguridad permitan la comunicación.

<!-- repaso:08 -->
#### Cómo se relacionan los componentes

El **prefijo CIDR** indica cuántos bits de una dirección pertenecen a la red. En una subred IPv4 de Azure, calcula 2 elevado a (32 menos el prefijo) y resta cinco direcciones reservadas. La interfaz de red recibe su IP privada de esa subred. Las cifras suponen una subred sin otras asignaciones.

| Subred IPv4 | Direcciones totales | Direcciones utilizables |
| --- | --- | --- |
| 10.0.1.0/24 | 256 | 251, desde 10.0.1.4 hasta 10.0.1.254 |
| 10.0.1.0/26 | 64 | 59, desde 10.0.1.4 hasta 10.0.1.62 |
| 10.0.1.0/27 | 32 | 27, desde 10.0.1.4 hasta 10.0.1.30 |
| 10.0.1.0/29 | 8 | 3, desde 10.0.1.4 hasta 10.0.1.6 |

> [!TIP]
> Para 28 interfaces con una IP cada una, una /27 se queda corta. Elige /26 si buscas la subred más pequeña que las admite.

<details>
<summary>Ver también el diagrama del caso</summary>

```mermaid
flowchart TD
    V["VNet · 10.0.0.0/16"] --> A["Subred web · 10.0.1.0/24"]
    V --> B["Subred datos · 10.0.2.0/24"]
    A --> W["VM web · 10.0.1.4"]
    B --> D["VM datos · 10.0.2.4"]
```

</details>

</details>

**Prueba una variante**

Añade un punto de entrada público para clientes de Internet sin asignar una IP pública a la VM de datos. Retoma el dibujo el día 13.

Microsoft Learn · [Redes virtuales](https://learn.microsoft.com/es-es/azure/virtual-network/virtual-networks-overview) · [IP públicas](https://learn.microsoft.com/es-es/azure/virtual-network/ip-services/public-ip-addresses) · [Rutas](https://learn.microsoft.com/es-es/azure/virtual-network/virtual-networks-udr-overview) · [Direcciones reservadas](https://learn.microsoft.com/es-es/azure/virtual-network/virtual-networks-faq)

## Día 9

### Reglas efectivas de NSG y ASG

**Recorrido de entrada**

Representa los grupos de seguridad de red (NSG) como dos controles. Dibuja uno en la subred y otro en la interfaz de red (NIC).

**Resuelve el caso**

Una nueva conexión entrante está permitida en la subred y denegada en la NIC. ¿Llega a la VM?

<details>
<summary>Ver el mapa mental y comprobar mi respuesta</summary>

![Mapa mental de Reglas efectivas de NSG y ASG](../assets/mapas/dia-09.svg)

[Abrir el mapa del día 9 a tamaño completo](../assets/mapas/dia-09.svg)

**Queda bloqueada en la NIC.** Para que pase una conexión nueva, los dos NSG asociados deben permitirla. Dentro de cada NSG se evalúa primero la regla coincidente con el número de prioridad más bajo.

<!-- repaso:09 -->
#### Cómo se relacionan los componentes

Un **NSG** controla el tráfico mediante reglas. Cada regla compara origen, destino, puertos y protocolo. Un **ASG** agrupa interfaces por función para usarlas como origen o destino. Las prioridades se comparan dentro de cada NSG y en la misma dirección. Para una conexión nueva, todos los NSG del recorrido deben permitirla.

| Escenario | Orden de evaluación | Resultado |
| --- | --- | --- |
| Entrada a una VM | Subred y después interfaz | Una denegación detiene el flujo |
| Salida de una VM | Interfaz y después subred | Ambos NSG deben permitir la salida |
| Mismo NSG | Permitir 100 y denegar 200 | Si ambas coinciden, gana permitir |
| Dos NSG distintos | Subred permite e interfaz deniega | Se bloquea aunque la subred permita |

> [!TIP]
> Un NSG mantiene el estado de los flujos. Para comprobar una regla modificada, abre una conexión nueva. Una sesión previa puede seguir activa.

<details>
<summary>Ver también el diagrama del caso</summary>

```mermaid
flowchart LR
    A["Entrada"] --> B{"¿Permite la subred?"}
    B -->|Sí| C{"¿Permite la NIC?"}
    B -->|No| X["Bloqueada"]
    C -->|No| X
    C -->|Sí| V["VM"]
```

</details>

</details>

**Prueba una variante**

Invierte el recorrido para una conexión saliente nueva. Usa un grupo de seguridad de aplicaciones (ASG) para identificar las interfaces del nivel web en una regla.

Microsoft Learn · [Orden de evaluación](https://learn.microsoft.com/es-es/azure/virtual-network/network-security-group-how-it-works) · [Prioridades y ASG](https://learn.microsoft.com/es-es/azure/virtual-network/network-security-groups-overview)

## Día 10

### Emparejamiento de redes

**Mapa de conexiones**

Dibuja tres redes como puntos. Marca solo los emparejamientos que se han creado.

**Resuelve el caso**

Hay emparejamiento entre A y B, y entre B y C. ¿Qué conexión falta para comunicar A y C directamente?

<details>
<summary>Ver el mapa mental y comprobar mi respuesta</summary>

![Mapa mental de Emparejamiento de redes](../assets/mapas/dia-10.svg)

[Abrir el mapa del día 10 a tamaño completo](../assets/mapas/dia-10.svg)

**Falta emparejar A con C.** Los emparejamientos por sí solos no son transitivos. La línea punteada representa el enlace que falta.

<!-- repaso:10 -->
#### Cómo se relacionan los componentes

El **emparejamiento** conecta dos redes por la infraestructura privada de Microsoft. Cada red tiene su propia configuración del enlace. Si A y C comparten una red central B, el tráfico entre ellas requiere una conexión directa o una ruta de tránsito diseñada expresamente. Permitir tráfico reenviado por sí solo no crea esa ruta.

| Topología | Qué existe | Consecuencia para A y C |
| --- | --- | --- |
| A y C emparejadas | Conexión directa | Revisar permisos y reglas de acceso |
| A con B y B con C | Dos pares distintos | Falta tránsito automático entre A y C |
| Tránsito por B | Dispositivo que reenvía tráfico | Configurar rutas de ida y vuelta |
| Rangos superpuestos | Direcciones en conflicto | Corregir rangos antes del peering de VNet |

> [!TIP]
> Dibuja solo los enlaces configurados. Si el caso exige inspección en B, revisa el reenvío y el retorno antes de proponer un enlace directo.

<details>
<summary>Ver también el diagrama del caso</summary>

```mermaid
flowchart LR
    A["VNet A"] <-->|Peering| B["VNet B"]
    B <-->|Peering| C["VNet C"]
    A -.- C
```

</details>

</details>

**Prueba una variante**

Borra el enlace B–C. Señala qué par conserva conectividad directa por emparejamiento y comprueba si los rangos de direcciones se superponen antes de proponer otro enlace.

Microsoft Learn · [Emparejamiento](https://learn.microsoft.com/es-es/azure/virtual-network/virtual-network-peering-overview) · [Requisitos y restricciones](https://learn.microsoft.com/es-es/azure/virtual-network/virtual-network-manage-peering)

## Día 11

### Rutas definidas por el usuario

**Selección de ruta**

Dibuja una IP de destino y dos rutas efectivas que coincidan con ella. Escribe el siguiente salto de cada una.

**Resuelve el caso**

Para 10.2.1.8 están activas dos rutas definidas por el usuario (UDR). Una cubre 10.2.0.0/16 y otra 0.0.0.0/0. ¿Cuál se elige?

<details>
<summary>Ver el mapa mental y comprobar mi respuesta</summary>

![Mapa mental de Rutas definidas por el usuario](../assets/mapas/dia-11.svg)

[Abrir el mapa del día 11 a tamaño completo](../assets/mapas/dia-11.svg)

**Se elige 10.2.0.0/16.** Entre estas dos rutas gana el prefijo coincidente más largo. El siguiente salto indica hacia dónde se envía el tráfico. Las reglas de seguridad siguen siendo relevantes.

<!-- repaso:11 -->
#### Cómo se relacionan los componentes

Una **UDR** es una ruta definida por el usuario en una tabla asociada a una subred. Azure combina rutas del sistema, rutas propagadas mediante BGP y rutas de usuario. Para un destino concreto, descarta primero los prefijos que no coinciden. En rutas ordinarias con igual prefijo, la preferencia es UDR, BGP y sistema. Las rutas del sistema para la VNet, el emparejamiento y los puntos de servicio tienen preferencia especial frente a rutas BGP.

| Destino 10.2.1.8 | Prefijos que coinciden | Decisión en cada escenario |
| --- | --- | --- |
| Caso original | 10.2.0.0/16 y 0.0.0.0/0 | Gana /16 por ser más específica |
| Se añade otra UDR | También coincide 10.2.1.0/24 | Ahora gana /24 por su mayor longitud |
| Solo queda la ruta /0 | Únicamente 0.0.0.0/0 | Se usa la ruta predeterminada |

> [!TIP]
> Compara primero la longitud del prefijo. Una ruta de usuario /0 no sustituye automáticamente una ruta más específica.

<details>
<summary>Ver también el diagrama del caso</summary>

```mermaid
flowchart TD
    A["Destino · 10.2.1.8"] --> B["10.2.0.0/16"]
    A --> C["0.0.0.0/0"]
    B --> D["Más específica · salto elegido"]
    C --> E["Predeterminada · queda en segundo lugar"]
```

</details>

</details>

**Prueba una variante**

Sustituye el destino por 10.3.1.8. Tacha la ruta que ya no coincide y señala a qué subred asociarías la tabla de rutas para influir en el tráfico de origen.

Microsoft Learn · [Selección de rutas](https://learn.microsoft.com/es-es/azure/virtual-network/virtual-networks-udr-overview) · [Network Watcher](https://learn.microsoft.com/es-es/azure/network-watcher/network-watcher-overview)

## Día 12

### DNS privado y acceso a servicios

**Comparación de caminos**

Dibuja dos caminos desde una subred hacia Storage. Anota qué dirección debe devolver el sistema de nombres de dominio (DNS) al cliente en cada camino.

**Resuelve el caso**

Una aplicación debe llegar a Blob mediante una IP privada asignada en la VNet. ¿Qué tipo de punto de conexión eliges y qué verificas en DNS?

<details>
<summary>Ver el mapa mental y comprobar mi respuesta</summary>

![Mapa mental de DNS privado y acceso a servicios](../assets/mapas/dia-12.svg)

[Abrir el mapa del día 12 a tamaño completo](../assets/mapas/dia-12.svg)

**Punto de conexión privado.** Desde la red cliente, el nombre del servicio debe resolverse a la IP privada del punto. Con un punto de conexión de servicio, el destino conserva su dirección pública y el tráfico recorre la red troncal de Azure.

<!-- repaso:12 -->
#### Cómo se relacionan los componentes

Un **punto de conexión de servicio** identifica la subred ante el servicio. Un **punto de conexión privado** crea una interfaz con IP privada para un recurso o subrecurso. En Storage, Blob y Files son destinos distintos. Comprueba qué nombre consulta la aplicación y qué IP obtiene desde su red.

| Propiedad | Service Endpoint | Private Endpoint |
| --- | --- | --- |
| Destino | IP pública del servicio | IP privada de la VNet |
| Control | Subred y regla de red del servicio | Conexión aprobada al subrecurso |
| DNS | Conserva la resolución pública | Debe devolver la IP privada al cliente |
| Ejemplo | Permitir una subred en Storage | Acceder a Blob por Private Link |

> [!TIP]
> Crear un punto privado deja intacto el acceso público de Storage. Si el caso exige acceso exclusivamente privado, restringe también el punto público.

<details>
<summary>Ver también el diagrama del caso</summary>

```mermaid
flowchart TD
    A["Cliente en la VNet"] --> S["Punto de conexión de servicio"]
    A --> P["Punto de conexión privado"]
    S --> B["Dirección pública del servicio"]
    P --> C["IP privada de la VNet"]
    C --> D["Private Link hacia Blob"]
```

</details>

</details>

**Prueba una variante**

Dibuja una zona DNS privada y su vínculo a la VNet. Señala qué respuesta esperas dentro de la red y qué revisarías si todavía aparece una IP pública.

Microsoft Learn · [Puntos de servicio](https://learn.microsoft.com/es-es/azure/virtual-network/virtual-network-service-endpoints-overview) · [Puntos privados](https://learn.microsoft.com/es-es/azure/private-link/private-endpoint-overview) · [DNS privado](https://learn.microsoft.com/es-es/azure/dns/private-dns-overview) · [Azure DNS](https://learn.microsoft.com/es-es/azure/dns/dns-overview) · [Acceso privado a Storage](https://learn.microsoft.com/es-es/azure/storage/common/storage-private-endpoints)

## Día 13

### Balanceo de carga

**Flujo con sondeo**

Traza el recorrido de una conexión nueva desde el cliente hasta dos VM detrás de Azure Load Balancer. Dibuja los sondeos aparte.

**Resuelve el caso**

El sondeo declara que la VM 2 no está disponible y que la VM 1 está sana. ¿A cuál se dirigirán las nuevas conexiones de la regla?

<details>
<summary>Ver el mapa mental y comprobar mi respuesta</summary>

![Mapa mental de Balanceo de carga](../assets/mapas/dia-13.svg)

[Abrir el mapa del día 13 a tamaño completo](../assets/mapas/dia-13.svg)

**A la VM 1.** El sondeo determina qué instancias pueden recibir nuevas conexiones. Si falla una comprobación, revisa el servicio, el puerto del sondeo y las reglas de red.

<!-- repaso:13 -->
#### Cómo se relacionan los componentes

Una **regla** relaciona la IP y el puerto de entrada con un grupo de servidores y un puerto de destino. El **sondeo** determina qué instancias están disponibles para conexiones nuevas. Si un servidor queda fuera, comprueba el puerto del sondeo, la respuesta del servicio y las reglas de seguridad.

| Servicio | Qué examina | Cuándo elegirlo |
| --- | --- | --- |
| Load Balancer público | TCP o UDP con IP frontal pública | Conexiones desde Internet |
| Load Balancer interno | TCP o UDP con IP frontal privada | Repartir tráfico de una red privada |
| Application Gateway | HTTP o HTTPS de capa 7 | Elegir el destino según la ruta web |

> [!TIP]
> Si /api y /imagenes deben ir a grupos diferentes por la misma IP y puerto, se necesita interpretar la URL. Considera Application Gateway.

<details>
<summary>Ver también el diagrama del caso</summary>

```mermaid
flowchart TD
    A["Cliente"] --> B["IP frontal y regla"]
    B --> C["Grupo de servidores"]
    C --> D["VM 1 · disponible"]
    S["Sondeo"] -.-> D
    S -.-> E["VM 2 · no disponible"]
```

</details>

</details>

**Prueba una variante**

Cambia la IP frontal pública por una privada para dibujar un balanceador interno. Explica qué cambia para los clientes y qué función mantiene el sondeo.

Microsoft Learn · [Azure Load Balancer](https://learn.microsoft.com/es-es/azure/load-balancer/load-balancer-overview) · [Sondeos de estado](https://learn.microsoft.com/es-es/azure/load-balancer/load-balancer-custom-probe-overview) · [Opciones de equilibrio de carga](https://learn.microsoft.com/es-es/azure/architecture/guide/technology-choices/load-balancing-overview)

## Día 14

### Bastion y diagnóstico de red

**Árbol de diagnóstico**

Separa la administración de una VM del tráfico de su aplicación. Escribe qué herramienta responde a cada pregunta.

**Resuelve el caso**

Necesitas administrar una VM sin IP pública propia y observar a lo largo del tiempo la conectividad entre dos máquinas. ¿Qué usarías?

<details>
<summary>Ver el mapa mental y comprobar mi respuesta</summary>

![Mapa mental de Bastion y diagnóstico de red](../assets/mapas/dia-14.svg)

[Abrir el mapa del día 14 a tamaño completo](../assets/mapas/dia-14.svg)

**Azure Bastion para la sesión administrativa y Monitor de conexión para el seguimiento.** Si buscas explicar una ruta concreta, consulta el siguiente salto en Network Watcher.

<!-- repaso:14 -->
#### Cómo se relacionan los componentes

**Bastion** permite iniciar sesiones administrativas por RDP o SSH con la IP privada de la VM. **Network Watcher** ayuda a localizar fallos de conectividad. Distingue una comprobación puntual del seguimiento continuo. Una sesión administrativa correcta tampoco confirma que el puerto de la aplicación esté disponible.

| Herramienta | Pregunta que responde | Resultado esperado |
| --- | --- | --- |
| Azure Bastion | ¿Cómo administro la VM? | Sesión RDP o SSH |
| IP flow verify | ¿Una regla bloquea este flujo? | Decisión y regla de seguridad |
| Next hop | ¿Adónde se envía el paquete? | Tipo y dirección del siguiente salto |
| Connection Monitor | ¿Cuándo falla la conexión? | Historial de conectividad y latencia |

> [!TIP]
> Para un Bastion dedicado nuevo, reserva AzureBastionSubnet de tamaño /26 o mayor. La oferta Developer usa una arquitectura compartida.

<details>
<summary>Ver también el diagrama del caso</summary>

```mermaid
flowchart LR
    A["Objetivo"] --> B["Acceder a la VM"]
    A --> C["Investigar conectividad"]
    B --> D["Azure Bastion · RDP o SSH"]
    C --> E["Network Watcher"]
    E --> F["Monitor de conexión · seguimiento continuo"]
    E --> G["Siguiente salto · ruta"]
```

</details>

</details>

**Prueba una variante**

Recupera el dibujo del día 8. Si una aplicación falla por nombre, marca dónde comprobar DNS, ruta, NSG y puerto de destino. Identifica la primera comprobación que harías y justifícala.

Microsoft Learn · [Azure Bastion](https://learn.microsoft.com/es-es/azure/bastion/bastion-overview) · [Network Watcher](https://learn.microsoft.com/es-es/azure/network-watcher/network-watcher-overview) · [Monitor de conexión](https://learn.microsoft.com/es-es/azure/network-watcher/connection-monitor-overview) · [Configuración de Bastion](https://learn.microsoft.com/es-es/azure/bastion/configuration-settings)
