# Redes virtuales en mapas

[Plan de 28 días](../00-getting-started/mapas-mentales.md) · [Mapa del módulo 04](../assets/mapas/modulo-04.svg) · [Volver al módulo](README.md)

**¿A qué IP va la solicitud, por dónde pasa y qué regla la deja entrar?**

Cada día incluye un caso guiado y dos preguntas originales de práctica. Intenta responder antes de abrir las soluciones. También puedes practicar con las [preguntas de síntesis del módulo](README.md#preguntas-az-104-del-módulo-04).

**Ir a las preguntas** · [Día 8](#preguntas-az-104-del-día-8) · [Día 9](#preguntas-az-104-del-día-9) · [Día 10](#preguntas-az-104-del-día-10) · [Día 11](#preguntas-az-104-del-día-11) · [Día 12](#preguntas-az-104-del-día-12) · [Día 13](#preguntas-az-104-del-día-13) · [Día 14](#preguntas-az-104-del-día-14)

## Día 8

**Repaso con las diapositivas** · [M4 · Direcciones IP, seguridad y DNS](temario.md#m4)

### Red virtual, subredes e IP

[Resolver las dos preguntas de examen](#preguntas-az-104-del-día-8)

**Mapa de ubicación**

Dibuja una red virtual (VNet) con dos subredes. Coloca una máquina virtual (VM) en cada una y escribe sus direcciones privadas.

**Resuelve el caso**

Dos VM de la misma VNet necesitan comunicarse entre subredes. ¿Es obligatorio asignarles direcciones IP públicas?

<details>
<summary><img src="../assets/botones/pill-desplegar.svg" height="20" align="absmiddle" alt="Desplegar" /> &nbsp;<b>Ver el mapa mental y comprobar mi respuesta</b></summary>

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
<summary><img src="../assets/botones/pill-desplegar.svg" height="20" align="absmiddle" alt="Desplegar" /> &nbsp;<b>Ver también el diagrama del caso</b></summary>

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

#### Preguntas AZ-104 del día 8

Elige una sola opción en cada caso antes de desplegar la respuesta.

**Caso 1 · Capacidad para una ampliación**

Una subred IPv4 nueva debe alojar ahora 25 interfaces y otras cuatro el próximo mes, con una IP privada por interfaz. No habrá otros consumidores. ¿Cuál es la subred más pequeña que permite ese crecimiento?

- **A.** /28
- **B.** /27
- **C.** /25
- **D.** /26

<details>
<summary><img src="../assets/botones/pill-desplegar.svg" height="20" align="absmiddle" alt="Desplegar" /> &nbsp;<b>Ver respuesta y explicación de las cuatro opciones</b></summary>

**Respuesta correcta · D**

De 64 direcciones quedan 59 utilizables. Es el bloque más pequeño de los propuestos que admite 29 interfaces.

**Por qué se descartan las demás opciones**

- **A.** Sus 16 direcciones dejan 11 utilizables al descontar las cinco reservadas.
- **B.** Tiene 27 direcciones utilizables. Admite las 25 actuales, pero faltarán dos al crecer.
- **C.** Ofrece 123 direcciones utilizables. Cumple la capacidad, aunque consume más espacio que el necesario.

Microsoft Learn · [Direcciones reservadas](https://learn.microsoft.com/es-es/azure/virtual-network/virtual-networks-faq) · [Subredes](https://learn.microsoft.com/es-es/azure/virtual-network/virtual-network-manage-subnet)

</details>

**Caso 2 · Dirección privada estática**

Creas la subred 10.8.2.64/27. Quieres asignar a una interfaz la primera IP privada que Azure permite usar en ese bloque vacío. ¿Cuál seleccionas?

- **A.** 10.8.2.65
- **B.** 10.8.2.68
- **C.** 10.8.2.67
- **D.** 10.8.2.95

<details>
<summary><img src="../assets/botones/pill-desplegar.svg" height="20" align="absmiddle" alt="Desplegar" /> &nbsp;<b>Ver respuesta y explicación de las cuatro opciones</b></summary>

**Respuesta correcta · B**

Las cuatro primeras direcciones son .64, .65, .66 y .67. La primera asignable es .68.

**Por qué se descartan las demás opciones**

- **A.** Es la segunda dirección del bloque y está reservada para la puerta de enlace.
- **C.** Es la cuarta dirección del bloque, todavía reservada.
- **D.** Es la última dirección del bloque y Azure también la reserva.

Microsoft Learn · [Direcciones reservadas](https://learn.microsoft.com/es-es/azure/virtual-network/virtual-networks-faq) · [Subredes](https://learn.microsoft.com/es-es/azure/virtual-network/virtual-network-manage-subnet)

</details>

## Día 9

**Repaso con las diapositivas** · [M4 · Direcciones IP, seguridad y DNS](temario.md#m4)

### Reglas efectivas de NSG y ASG

[Resolver las dos preguntas de examen](#preguntas-az-104-del-día-9)

**Recorrido de entrada**

Representa los grupos de seguridad de red (NSG) como dos controles. Dibuja uno en la subred y otro en la interfaz de red (NIC).

**Resuelve el caso**

Una nueva conexión entrante está permitida en la subred y denegada en la NIC. ¿Llega a la VM?

<details>
<summary><img src="../assets/botones/pill-desplegar.svg" height="20" align="absmiddle" alt="Desplegar" /> &nbsp;<b>Ver el mapa mental y comprobar mi respuesta</b></summary>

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
<summary><img src="../assets/botones/pill-desplegar.svg" height="20" align="absmiddle" alt="Desplegar" /> &nbsp;<b>Ver también el diagrama del caso</b></summary>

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

#### Preguntas AZ-104 del día 9

Elige una sola opción en cada caso antes de desplegar la respuesta.

**Caso 1 · La regla que decide el flujo**

Para una conexión TCP nueva al puerto 443, el NSG de subred tiene dos reglas coincidentes. La prioridad 110 permite y la 250 deniega. El NSG de la interfaz tiene una única regla coincidente que permite con prioridad 400. ¿Qué resultado dan estos NSG?

- **A.** Permiten la conexión
- **B.** Deniegan porque una regla de denegación siempre prevalece
- **C.** Deniegan porque 250 se evalúa antes que 400
- **D.** Deniegan porque gana la última regla de la subred

<details>
<summary><img src="../assets/botones/pill-desplegar.svg" height="20" align="absmiddle" alt="Desplegar" /> &nbsp;<b>Ver respuesta y explicación de las cuatro opciones</b></summary>

**Respuesta correcta · A**

En la subred se aplica primero la 110 y termina la evaluación. La interfaz también permite.

**Por qué se descartan las demás opciones**

- **B.** La decisión depende de la primera coincidencia por prioridad dentro de cada NSG.
- **C.** Esos valores pertenecen a NSG distintos y no se ordenan en una lista conjunta.
- **D.** La evaluación de la subred termina al encontrar la primera coincidencia.

Microsoft Learn · [Prioridades y estado de los NSG](https://learn.microsoft.com/es-es/azure/virtual-network/network-security-groups-overview) · [Orden de evaluación de los NSG](https://learn.microsoft.com/es-es/azure/virtual-network/network-security-group-how-it-works)

</details>

**Caso 2 · Sesión que sigue abierta**

Retiras la única regla que permitía conexiones SSH entrantes desde una oficina. La denegación predeterminada se aplica a las conexiones nuevas. Una sesión establecida sigue respondiendo. ¿Cómo validas el cambio sin alterar las reglas?

- **A.** Esperar a que el NSG cierre inmediatamente la sesión
- **B.** Eliminar la regla predeterminada de salida
- **C.** Abrir una sesión SSH nueva desde la misma oficina
- **D.** Cambiar simultáneamente el puerto y la dirección de origen

<details>
<summary><img src="../assets/botones/pill-desplegar.svg" height="20" align="absmiddle" alt="Desplegar" /> &nbsp;<b>Ver respuesta y explicación de las cuatro opciones</b></summary>

**Respuesta correcta · C**

Los NSG mantienen el estado. Una conexión nueva permite comprobar la política actual.

**Por qué se descartan las demás opciones**

- **A.** Un cambio de regla no obliga a cortar los flujos ya establecidos.
- **B.** La prueba es de entrada y las reglas predeterminadas no se eliminan de esa forma.
- **D.** Alteraría dos condiciones y ya no estarías validando el mismo acceso.

Microsoft Learn · [Prioridades y estado de los NSG](https://learn.microsoft.com/es-es/azure/virtual-network/network-security-groups-overview) · [Orden de evaluación de los NSG](https://learn.microsoft.com/es-es/azure/virtual-network/network-security-group-how-it-works)

</details>

## Día 10

**Repaso con las diapositivas** · [M5 · Conectividad entre sedes y redes](temario.md#m5)

### Emparejamiento de redes

[Resolver las dos preguntas de examen](#preguntas-az-104-del-día-10)

**Mapa de conexiones**

Dibuja tres redes como puntos. Marca solo los emparejamientos que se han creado.

**Resuelve el caso**

Hay emparejamiento entre A y B, y entre B y C. ¿Qué conexión falta para comunicar A y C directamente?

<details>
<summary><img src="../assets/botones/pill-desplegar.svg" height="20" align="absmiddle" alt="Desplegar" /> &nbsp;<b>Ver el mapa mental y comprobar mi respuesta</b></summary>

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
<summary><img src="../assets/botones/pill-desplegar.svg" height="20" align="absmiddle" alt="Desplegar" /> &nbsp;<b>Ver también el diagrama del caso</b></summary>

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

#### Preguntas AZ-104 del día 10

Elige una sola opción en cada caso antes de desplegar la respuesta.

**Caso 1 · Redes con direcciones repetidas**

Las redes A y B tienen espacios 10.0.0.0/16 y 10.0.8.0/24. Se exige un emparejamiento directo de las redes completas. ¿Qué debes resolver antes?

- **A.** Crear una zona DNS privada compartida
- **B.** Permitir el tráfico de ambas redes en los NSG
- **C.** Habilitar tráfico reenviado en ambos lados
- **D.** Cambiar los rangos para que no se solapen

<details>
<summary><img src="../assets/botones/pill-desplegar.svg" height="20" align="absmiddle" alt="Desplegar" /> &nbsp;<b>Ver respuesta y explicación de las cuatro opciones</b></summary>

**Respuesta correcta · D**

El bloque de B está dentro del de A. El emparejamiento completo exige espacios compatibles sin solapamiento.

**Por qué se descartan las demás opciones**

- **A.** Resolver nombres no elimina el conflicto entre las direcciones.
- **B.** Las reglas de seguridad no cambian los espacios de direcciones.
- **C.** Esa opción se ocupa del tráfico que llega mediante otro dispositivo.

Microsoft Learn · [Configuración de peering](https://learn.microsoft.com/es-es/azure/virtual-network/virtual-network-manage-peering) · [Emparejamiento de redes](https://learn.microsoft.com/es-es/azure/virtual-network/virtual-network-peering-overview)

</details>

**Caso 2 · Inspección en la red central**

Las redes Norte y Sur están emparejadas con Central. Todo flujo entre ellas debe pasar por un dispositivo virtual de inspección de Central que ya tiene reenvío IP. ¿Qué diseño cumple la condición en ambos sentidos?

- **A.** Emparejar directamente Norte y Sur sin rutas personalizadas
- **B.** Crear rutas de ida y vuelta por el dispositivo y permitir tráfico reenviado en los enlaces pertinentes
- **C.** Permitir tráfico reenviado únicamente
- **D.** Añadir solo una ruta en Norte hacia Sur

<details>
<summary><img src="../assets/botones/pill-desplegar.svg" height="20" align="absmiddle" alt="Desplegar" /> &nbsp;<b>Ver respuesta y explicación de las cuatro opciones</b></summary>

**Respuesta correcta · B**

Las rutas dirigen ambos sentidos al dispositivo y los emparejamientos admiten el tráfico que reenvía.

**Por qué se descartan las demás opciones**

- **A.** El camino directo permite evitar el dispositivo de inspección.
- **C.** Esa opción no crea las rutas entre las redes periféricas.
- **D.** Falta dirigir el tráfico de retorno por el dispositivo de inspección.

Microsoft Learn · [Configuración de peering](https://learn.microsoft.com/es-es/azure/virtual-network/virtual-network-manage-peering) · [Selección de rutas](https://learn.microsoft.com/es-es/azure/virtual-network/virtual-networks-udr-overview) · [Emparejamiento de redes](https://learn.microsoft.com/es-es/azure/virtual-network/virtual-network-peering-overview)

</details>

## Día 11

**Repaso con las diapositivas** · [M5 · Conectividad entre sedes y redes](temario.md#m5)

### Rutas definidas por el usuario

[Resolver las dos preguntas de examen](#preguntas-az-104-del-día-11)

**Selección de ruta**

Dibuja una IP de destino y dos rutas efectivas que coincidan con ella. Escribe el siguiente salto de cada una.

**Resuelve el caso**

Para 10.2.1.8 están activas dos rutas definidas por el usuario (UDR). Una cubre 10.2.0.0/16 y otra 0.0.0.0/0. ¿Cuál se elige?

<details>
<summary><img src="../assets/botones/pill-desplegar.svg" height="20" align="absmiddle" alt="Desplegar" /> &nbsp;<b>Ver el mapa mental y comprobar mi respuesta</b></summary>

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
<summary><img src="../assets/botones/pill-desplegar.svg" height="20" align="absmiddle" alt="Desplegar" /> &nbsp;<b>Ver también el diagrama del caso</b></summary>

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

#### Preguntas AZ-104 del día 11

Elige una sola opción en cada caso antes de desplegar la respuesta.

**Caso 1 · Ruta de una sucursal**

Una interfaz tiene tres rutas de usuario activas. 0.0.0.0/0 apunta al dispositivo A, 172.20.0.0/16 al B y 172.20.32.0/20 al C. ¿Qué salto se selecciona para 172.20.45.8?

- **A.** Dispositivo A
- **B.** Dispositivo B
- **C.** Dispositivo C
- **D.** Ningún salto porque el tercer octeto debe ser 32

<details>
<summary><img src="../assets/botones/pill-desplegar.svg" height="20" align="absmiddle" alt="Desplegar" /> &nbsp;<b>Ver respuesta y explicación de las cuatro opciones</b></summary>

**Respuesta correcta · C**

El /20 incluye los terceros octetos del 32 al 47. El 45 está en ese rango y gana el prefijo más largo.

**Por qué se descartan las demás opciones**

- **A.** La ruta predeterminada coincide, pero su prefijo es el menos específico.
- **B.** El prefijo /16 abarca el destino, aunque existe una coincidencia más larga.
- **D.** Un /20 cubre varios valores en el tercer octeto. El 32 indica el comienzo del bloque.

Microsoft Learn · [Selección de rutas](https://learn.microsoft.com/es-es/azure/virtual-network/virtual-networks-udr-overview)

</details>

**Caso 2 · Empate de prefijos**

Para una red local 172.30.0.0/16 se aprende una ruta por BGP y se configura una UDR con el mismo prefijo hacia un firewall. No hay rutas más específicas ni rutas especiales de Azure. ¿Qué sucede con el tráfico a 172.30.5.9?

- **A.** Se usa la UDR hacia el firewall
- **B.** Se usa BGP por ser una ruta dinámica
- **C.** Se reparte el tráfico entre las dos rutas
- **D.** Se descartan los paquetes por duplicidad

<details>
<summary><img src="../assets/botones/pill-desplegar.svg" height="20" align="absmiddle" alt="Desplegar" /> &nbsp;<b>Ver respuesta y explicación de las cuatro opciones</b></summary>

**Respuesta correcta · A**

Al empatar la longitud de estos prefijos ordinarios, se prefiere la ruta definida por el usuario.

**Por qué se descartan las demás opciones**

- **B.** BGP queda detrás de una UDR con el mismo prefijo en este escenario.
- **C.** Los orígenes tienen distinta preferencia, por lo que el empate se resuelve antes.
- **D.** Azure puede elegir entre esos orígenes sin descartar el tráfico por compartir prefijo.

Microsoft Learn · [Selección de rutas](https://learn.microsoft.com/es-es/azure/virtual-network/virtual-networks-udr-overview)

</details>

## Día 12

**Repaso con las diapositivas** · [M4 · Direcciones IP, seguridad y DNS](temario.md#m4) · [M5 · Conectividad entre sedes y redes](temario.md#m5)

### DNS privado y acceso a servicios

[Resolver las dos preguntas de examen](#preguntas-az-104-del-día-12)

**Comparación de caminos**

Dibuja dos caminos desde una subred hacia Storage. Anota qué dirección debe devolver el sistema de nombres de dominio (DNS) al cliente en cada camino.

**Resuelve el caso**

Una aplicación debe llegar a Blob mediante una IP privada asignada en la VNet. ¿Qué tipo de punto de conexión eliges y qué verificas en DNS?

<details>
<summary><img src="../assets/botones/pill-desplegar.svg" height="20" align="absmiddle" alt="Desplegar" /> &nbsp;<b>Ver el mapa mental y comprobar mi respuesta</b></summary>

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
<summary><img src="../assets/botones/pill-desplegar.svg" height="20" align="absmiddle" alt="Desplegar" /> &nbsp;<b>Ver también el diagrama del caso</b></summary>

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

#### Preguntas AZ-104 del día 12

Elige una sola opción en cada caso antes de desplegar la respuesta.

**Caso 1 · Resolución desde una segunda red**

Una cuenta de Blob tiene un punto privado aprobado y acceso público deshabilitado. Desde VNet-A el nombre devuelve la IP privada. Desde VNet-B devuelve la pública, aunque la IP privada es alcanzable. Ambas redes usan DNS de Azure y la zona privada solo está vinculada a A. ¿Qué cambio mínimo haces?

- **A.** Crear otra asignación de Storage Blob Data Reader
- **B.** Vincular también VNet-B a la zona DNS privada existente
- **C.** Crear otra ruta hacia la IP privada
- **D.** Habilitar el acceso público para B

<details>
<summary><img src="../assets/botones/pill-desplegar.svg" height="20" align="absmiddle" alt="Desplegar" /> &nbsp;<b>Ver respuesta y explicación de las cuatro opciones</b></summary>

**Respuesta correcta · B**

Permite que los clientes de B consulten el registro privado que ya funciona en A.

**Por qué se descartan las demás opciones**

- **A.** Un permiso de lectura no cambia la dirección que devuelve DNS.
- **C.** La ruta ya funciona y no influye en el valor resuelto para el nombre.
- **D.** Evitaría la restricción solicitada y mantendría la resolución pública.

Microsoft Learn · [Private Link para Storage](https://learn.microsoft.com/es-es/azure/storage/common/storage-private-endpoints) · [DNS privado](https://learn.microsoft.com/es-es/azure/dns/private-dns-overview) · [Puntos privados](https://learn.microsoft.com/es-es/azure/private-link/private-endpoint-overview)

</details>

**Caso 2 · Acceso desde una subred autorizada**

Debes permitir el acceso a Storage por su punto público solo desde una subred concreta. Quieres identificar la subred en la regla de red y evitar asignar una IP privada adicional al servicio. ¿Qué eliges?

- **A.** Un punto privado para Blob
- **B.** Una zona DNS privada sin cambios en Storage
- **C.** Una SAS de lectura para todos los clientes
- **D.** Un punto de servicio de Storage y una regla de red para esa subred

<details>
<summary><img src="../assets/botones/pill-desplegar.svg" height="20" align="absmiddle" alt="Desplegar" /> &nbsp;<b>Ver respuesta y explicación de las cuatro opciones</b></summary>

**Respuesta correcta · D**

La cuenta puede aceptar la identidad de la subred por el punto público al limitar el acceso a redes seleccionadas.

**Por qué se descartan las demás opciones**

- **A.** Asigna una IP privada en la red y cambia el camino de acceso.
- **B.** Cambia la resolución de nombres, pero no autoriza una subred en la cuenta.
- **C.** Restringe las operaciones delegadas, pero no configura el origen de red permitido.

Microsoft Learn · [Puntos de servicio](https://learn.microsoft.com/es-es/azure/virtual-network/virtual-network-service-endpoints-overview) · [Puntos privados](https://learn.microsoft.com/es-es/azure/private-link/private-endpoint-overview) · [Private Link para Storage](https://learn.microsoft.com/es-es/azure/storage/common/storage-private-endpoints)

</details>

## Día 13

**Repaso con las diapositivas** · [M6 · Distribución del tráfico y diagnóstico](temario.md#m6)

### Balanceo de carga

[Resolver las dos preguntas de examen](#preguntas-az-104-del-día-13)

**Flujo con sondeo**

Traza el recorrido de una conexión nueva desde el cliente hasta dos VM detrás de Azure Load Balancer. Dibuja los sondeos aparte.

**Resuelve el caso**

El sondeo declara que la VM 2 no está disponible y que la VM 1 está sana. ¿A cuál se dirigirán las nuevas conexiones de la regla?

<details>
<summary><img src="../assets/botones/pill-desplegar.svg" height="20" align="absmiddle" alt="Desplegar" /> &nbsp;<b>Ver el mapa mental y comprobar mi respuesta</b></summary>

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
<summary><img src="../assets/botones/pill-desplegar.svg" height="20" align="absmiddle" alt="Desplegar" /> &nbsp;<b>Ver también el diagrama del caso</b></summary>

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

#### Preguntas AZ-104 del día 13

Elige una sola opción en cada caso antes de desplegar la respuesta.

**Caso 1 · Una instancia sale del reparto**

Un Load Balancer Standard distribuye tráfico entre dos VM. El sondeo HTTP a /salud devuelve 200 en la primera y 500 repetidamente en la segunda. Se ha superado el umbral de fallo. ¿A dónde van las conexiones nuevas de esa regla?

- **A.** Solo a la primera VM
- **B.** A ambas porque las dos aceptan TCP
- **C.** Solo a la segunda para volver a probarla
- **D.** A ninguna mientras alguna esté en mal estado

<details>
<summary><img src="../assets/botones/pill-desplegar.svg" height="20" align="absmiddle" alt="Desplegar" /> &nbsp;<b>Ver respuesta y explicación de las cuatro opciones</b></summary>

**Respuesta correcta · A**

La segunda queda fuera del reparto de conexiones nuevas hasta recuperar el estado correcto.

**Por qué se descartan las demás opciones**

- **B.** El sondeo configurado verifica la respuesta HTTP. Aceptar TCP es insuficiente.
- **C.** Los sondeos de recuperación son independientes de las conexiones de clientes.
- **D.** La primera sigue disponible y puede recibir conexiones nuevas.

Microsoft Learn · [Sondeos de estado](https://learn.microsoft.com/es-es/azure/load-balancer/load-balancer-custom-probe-overview) · [Azure Load Balancer](https://learn.microsoft.com/es-es/azure/load-balancer/load-balancer-overview)

</details>

**Caso 2 · Servicio TCP interno**

Un servicio TCP en el puerto 9000 se ejecuta en tres VM. Solo lo consumen clientes de la red privada. Necesitas una IP frontal privada estable, distribuir conexiones y excluir las VM que dejen de responder. ¿Qué configuras?

- **A.** Load Balancer público con una regla TCP
- **B.** Una regla de NAT de entrada hacia una VM
- **C.** Load Balancer interno con una regla TCP, un grupo de servidores y un sondeo
- **D.** Una zona DNS privada con tres registros A

<details>
<summary><img src="../assets/botones/pill-desplegar.svg" height="20" align="absmiddle" alt="Desplegar" /> &nbsp;<b>Ver respuesta y explicación de las cuatro opciones</b></summary>

**Respuesta correcta · C**

Reúne el punto frontal privado, el reparto del tráfico y la comprobación de disponibilidad.

**Por qué se descartan las demás opciones**

- **A.** El punto frontal sería público y se exige una IP privada.
- **B.** Dirige ese puerto a un destino concreto. Falta la distribución entre instancias sanas.
- **D.** Resuelve direcciones, pero por sí sola no comprueba la salud ni proporciona una IP frontal única.

Microsoft Learn · [Azure Load Balancer](https://learn.microsoft.com/es-es/azure/load-balancer/load-balancer-overview) · [Equilibrio de carga](https://learn.microsoft.com/es-es/azure/architecture/guide/technology-choices/load-balancing-overview) · [Sondeos de estado](https://learn.microsoft.com/es-es/azure/load-balancer/load-balancer-custom-probe-overview)

</details>

## Día 14

**Repaso con las diapositivas** · [M6 · Distribución del tráfico y diagnóstico](temario.md#m6)

### Bastion y diagnóstico de red

[Resolver las dos preguntas de examen](#preguntas-az-104-del-día-14)

**Árbol de diagnóstico**

Separa la administración de una VM del tráfico de su aplicación. Escribe qué herramienta responde a cada pregunta.

**Resuelve el caso**

Necesitas administrar una VM sin IP pública propia y observar a lo largo del tiempo la conectividad entre dos máquinas. ¿Qué usarías?

<details>
<summary><img src="../assets/botones/pill-desplegar.svg" height="20" align="absmiddle" alt="Desplegar" /> &nbsp;<b>Ver el mapa mental y comprobar mi respuesta</b></summary>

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
<summary><img src="../assets/botones/pill-desplegar.svg" height="20" align="absmiddle" alt="Desplegar" /> &nbsp;<b>Ver también el diagrama del caso</b></summary>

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

#### Preguntas AZ-104 del día 14

Elige una sola opción en cada caso antes de desplegar la respuesta.

**Caso 1 · Regla que impide el acceso**

Se sospecha que una regla de seguridad impide una conexión TCP desde 10.1.0.4 hasta el puerto 443 de una VM. Necesitas probar esa combinación concreta y conocer la regla que permite o deniega el flujo. ¿Qué herramienta eliges?

- **A.** Next hop
- **B.** Connection Monitor
- **C.** Azure Bastion
- **D.** IP flow verify

<details>
<summary><img src="../assets/botones/pill-desplegar.svg" height="20" align="absmiddle" alt="Desplegar" /> &nbsp;<b>Ver respuesta y explicación de las cuatro opciones</b></summary>

**Respuesta correcta · D**

Evalúa dirección, protocolo, direcciones IP y puertos para determinar la decisión y la regla aplicable.

**Por qué se descartan las demás opciones**

- **A.** Identifica el siguiente salto de una ruta, no la regla de seguridad que coincide.
- **B.** Permite seguir conectividad y latencia durante un intervalo. La petición es una evaluación puntual de reglas.
- **C.** Proporciona acceso administrativo remoto a una VM.

Microsoft Learn · [Verificación de flujo IP](https://learn.microsoft.com/es-es/azure/network-watcher/ip-flow-verify-overview) · [Siguiente salto](https://learn.microsoft.com/es-es/azure/network-watcher/next-hop-overview) · [Monitor de conexión](https://learn.microsoft.com/es-es/azure/network-watcher/connection-monitor-overview) · [Azure Bastion](https://learn.microsoft.com/es-es/azure/bastion/bastion-overview)

</details>

**Caso 2 · Subred para administración remota**

Vas a crear un Bastion Standard nuevo en una VNet. Quieres cumplir el tamaño mínimo de su subred dedicada y reservar el menor número de direcciones posible. ¿Qué diseño eliges?

- **A.** AzureBastionSubnet con /27
- **B.** AzureBastionSubnet con /26
- **C.** Bastion-Prod con /26
- **D.** AzureBastionSubnet con /25

<details>
<summary><img src="../assets/botones/pill-desplegar.svg" height="20" align="absmiddle" alt="Desplegar" /> &nbsp;<b>Ver respuesta y explicación de las cuatro opciones</b></summary>

**Respuesta correcta · B**

Cumple el nombre requerido y utiliza el bloque mínimo admitido para este despliegue.

**Por qué se descartan las demás opciones**

- **A.** Es más pequeña que el mínimo exigido para un despliegue dedicado nuevo.
- **C.** Tiene capacidad suficiente, pero no usa el nombre requerido para la subred.
- **D.** Tiene capacidad suficiente, aunque reserva el doble de direcciones que una /26.

Microsoft Learn · [Configuración de Bastion](https://learn.microsoft.com/es-es/azure/bastion/configuration-settings) · [Azure Bastion](https://learn.microsoft.com/es-es/azure/bastion/bastion-overview)

</details>
