# Redes virtuales · Mapas del temario

[Comparación con las diapositivas](../00-getting-started/temario.md) · [Resumen del área](README.md) · [Mapas diarios](mapas.md)

[M4 · Direcciones IP, seguridad y DNS](#m4) · [Dos preguntas](#casos-m4)

[M5 · Conectividad entre sedes y redes](#m5) · [Dos preguntas](#casos-m5)

[M6 · Distribución del tráfico y diagnóstico](#m6) · [Dos preguntas](#casos-m6)

Elige una respuesta por caso antes de desplegar la solución. Los ejercicios son originales y las referencias técnicas proceden de Microsoft Learn.

## M4

### Direcciones IP, seguridad y DNS

[Día 8](mapas.md#día-8) · [Día 9](mapas.md#día-9) · [Día 12](mapas.md#día-12) · [Abrir SVG](../assets/mapas/temario-04.svg) · [Practicar](#casos-m4)

**Práctica guiada** · [Prioridad de NSG](../practicas-az/nsg.md)

**La web funciona por IP pero falla al consultar su nombre desde Internet. ¿En qué orden comprobarías la delegación, los registros y la red?**

**Direcciones y filtros.** Elige una IP privada estática dentro del rango utilizable de la subred si una aplicación depende de esa dirección. Configúrala en la interfaz de red de Azure. En una IP pública Standard IPv4 la asignación es estática. La IP pública Basic se retiró el 30 de septiembre de 2025. Para permitir entradas en una VM con IP Standard, revisa las reglas efectivas de los NSG de subred e interfaz. Un ASG agrupa interfaces por función para usarlas en esas reglas.

**Nombres.** El registrador del dominio debe apuntar a los servidores NS asignados a la zona pública. Para un subdominio, delega en la zona padre. Comprueba primero los NS y después el registro A o CNAME. En DNS privado con resolución de Azure, vincula la zona a cada red que deba consultarla. Activa el registro automático solo donde deban crearse registros de VM. El registro automático crea entradas para VM. Para un balanceador interno, crea el registro por separado.

![Mapa mental M4 · Direcciones IP, seguridad y DNS](../assets/mapas/temario-04.svg)

<!-- repaso:s04 -->

| Necesidad | Configuración | Resultado |
| --- | --- | --- |
| Delegar la zona | NS en el dominio padre | Indica quién responde por la zona |
| Nombre a IPv4 | Registro A | Devuelve una dirección IPv4 |
| Alias de un host | CNAME en un subdominio | Apunta a otro nombre DNS |
| Consultar en privado | Vínculo de resolución | Consulta sin registrar las VM |

> [!TIP]
> Si DNS devuelve la IP correcta, prueba el puerto y las rutas. Si devuelve otra IP, revisa la zona y el vínculo antes de tocar el NSG.

**Microsoft Learn**

- Direcciones y seguridad · [IP públicas](https://learn.microsoft.com/es-es/azure/virtual-network/ip-services/public-ip-addresses) · [IP privadas](https://learn.microsoft.com/es-es/azure/virtual-network/ip-services/private-ip-addresses) · [Retirada de IP Basic](https://learn.microsoft.com/es-es/azure/virtual-network/ip-services/public-ip-basic-upgrade-guidance) · [Grupos de seguridad de aplicaciones](https://learn.microsoft.com/es-es/azure/virtual-network/application-security-groups) · [Evaluación de NSG](https://learn.microsoft.com/es-es/azure/virtual-network/network-security-group-how-it-works)
- DNS · [Delegación DNS](https://learn.microsoft.com/es-es/azure/dns/dns-delegate-domain-azure-dns) · [Registros DNS](https://learn.microsoft.com/es-es/azure/dns/dns-zones-records) · [Vínculos de DNS privado](https://learn.microsoft.com/es-es/azure/dns/private-dns-virtual-network-links) · [Registro automático](https://learn.microsoft.com/es-es/azure/dns/private-dns-autoregistration)

### Casos M4

**Caso 1 · Cambio de proveedor DNS**

Una zona pública ya contiene el registro A correcto. Consultar los servidores de Azure directamente funciona, pero el registrador aún apunta al proveedor anterior. ¿Qué debes cambiar?

- **A.** La regla de entrada HTTPS
- **B.** El TTL del registro A en Azure
- **C.** El vínculo con la red virtual
- **D.** Los servidores NS del dominio en el registrador

<details>
<summary><img src="../assets/botones/pill-desplegar.svg" height="20" align="absmiddle" alt="Desplegar" /> &nbsp;<b>Ver respuesta y explicación de las cuatro opciones</b></summary>

**Respuesta correcta · D**

La delegación dirige las consultas públicas a los servidores autoritativos asignados por Azure.

**Por qué se descartan las demás opciones**

- **A.** Un NSG filtra el tráfico a la web y no decide qué servidor responde por el dominio.
- **B.** Acortarlo no cambia los servidores autoritativos de la zona padre.
- **C.** Los vínculos de redes virtuales se aplican a zonas privadas.

Microsoft Learn · [Delegación DNS](https://learn.microsoft.com/es-es/azure/dns/dns-delegate-domain-azure-dns) · [Registros DNS](https://learn.microsoft.com/es-es/azure/dns/dns-zones-records)

</details>

**Caso 2 · Registros de una granja de VM**

Una VNet está vinculada a una zona privada de Azure DNS con registro automático. Creas tres VM y un balanceador interno en ella. Sin automatización adicional, ¿qué recursos obtienen registros A de forma automática?

- **A.** Solo el balanceador interno
- **B.** Las tres VM
- **C.** Las tres VM y el balanceador
- **D.** Ninguno hasta delegar la zona en DNS público

<details>
<summary><img src="../assets/botones/pill-desplegar.svg" height="20" align="absmiddle" alt="Desplegar" /> &nbsp;<b>Ver respuesta y explicación de las cuatro opciones</b></summary>

**Respuesta correcta · B**

Se crean registros para las VM de la red. Para el balanceador debes crear su registro por separado.

**Por qué se descartan las demás opciones**

- **A.** El registro automático del vínculo se aplica a máquinas virtuales.
- **C.** El registro automático no abarca todos los recursos con IP privada.
- **D.** La creación automática depende del vínculo privado y no de la delegación pública.

Microsoft Learn · [Vínculos de DNS privado](https://learn.microsoft.com/es-es/azure/dns/private-dns-virtual-network-links) · [Registro automático](https://learn.microsoft.com/es-es/azure/dns/private-dns-autoregistration)

</details>

[Volver a M4](#m4) · [Todas las presentaciones](../00-getting-started/temario.md) · [Más casos](../07-practice-exams/README.md#preguntas-por-mapa)

---

## M5

### Conectividad entre sedes y redes

[Día 10](mapas.md#día-10) · [Día 11](mapas.md#día-11) · [Día 12](mapas.md#día-12) · [Abrir SVG](../assets/mapas/temario-05.svg) · [Practicar](#casos-m5)

**Práctica guiada** · [Peering global](../practicas-az/peering.md) · [Subred y Blob](../practicas-az/storage.md)

**Una sede y 20 personas en teletrabajo necesitan acceder a dos redes de Azure. ¿Dónde termina cada conexión?**

**Conexión híbrida.** Una VPN de sitio a sitio (S2S) conecta el dispositivo VPN de la sede con VPN Gateway en Azure mediante IPsec/IKE. La puerta de enlace de Azure usa GatewaySubnet. El recurso de puerta de enlace de red local representa el extremo remoto y sus prefijos. En punto a sitio (P2S), cada cliente establece su túnel y recibe una dirección del grupo de clientes. Evita solapamientos de direcciones. Si se requiere una conexión privada mediante un proveedor, valora un circuito ExpressRoute.

**Entre redes de Azure.** El emparejamiento conecta directamente dos redes por la red troncal de Microsoft. Una VPN VNet a VNet usa puertas de enlace y túneles IPsec/IKE. Si el centro comparte su puerta de enlace VPN, permite el tránsito desde el centro y configura la red periférica para usar la puerta remota. Comprueba las rutas efectivas en ambos sentidos y que una ruta definida por el usuario no desvíe el tráfico.

**Día 11 · Ejercicio sin desplegar puertas de enlace.** Dibuja una red central `10.80.0.0/16`, dos redes periféricas `10.81.0.0/16` y `10.82.0.0/16` y una sede `172.18.0.0/16`. Cada periferia está emparejada solo con el centro. Compara tres destinos.

| Objetivo | Configuración a comprobar | Evidencia |
| --- | --- | --- |
| Llegar a la sede desde ambas redes | El centro permite tránsito y cada periferia usa la puerta remota. La sede conoce ambos prefijos. | Ruta efectiva hacia 172.18.0.0/16 y ruta de retorno hacia cada red |
| Comunicar las redes periféricas directamente | Configurar el emparejamiento entre ambas. Compartir puerta hacia la sede no establece ese vínculo directo. | Vínculos conectados y ruta al prefijo de la otra red |
| Usar IPsec entre dos redes de Azure independientes | Como diseño alternativo, colocar una puerta VPN en cada red y configurar las conexiones VNet a VNet con una clave compartida coincidente. | Estado de las conexiones y tráfico de prueba entre direcciones privadas |

Una red que utiliza la puerta de enlace remota no puede tener su propia puerta de enlace. Antes de plantear una VPN entre redes, comprueba qué diseño aplica al caso.

**Acceso a Storage.** Un punto de conexión de servicio identifica la subred ante el servicio por su extremo público. Un punto privado asigna una IP en la red virtual. Comprueba qué dirección devuelve DNS desde el cliente real y si también debes restringir el acceso público.

![Mapa mental M5 · Conectividad entre sedes y redes](../assets/mapas/temario-05.svg)

<!-- repaso:s05 -->

| Origen | Solución | Qué debes identificar |
| --- | --- | --- |
| Un portátil | VPN P2S | Cliente, autenticación y grupo de IP |
| Una sede | VPN S2S | Dispositivo VPN y prefijos locales |
| Red del proveedor | ExpressRoute | Circuito privado y emparejamiento |
| Dos redes de Azure | Peering directo | Espacios de direcciones sin solapar |

> [!TIP]
> A y C no se comunican automáticamente por tener peering con B. Dibuja la ruta de ida y de vuelta y marca la puerta de enlace.

**Microsoft Learn**

- Conexión híbrida · [VPN Gateway](https://learn.microsoft.com/es-es/azure/vpn-gateway/vpn-gateway-about-vpngateways) · [VPN de punto a sitio](https://learn.microsoft.com/es-es/azure/vpn-gateway/point-to-site-about) · [ExpressRoute](https://learn.microsoft.com/es-es/azure/expressroute/expressroute-introduction) · [VPN entre redes](https://learn.microsoft.com/es-es/azure/vpn-gateway/vpn-gateway-howto-vnet-vnet-resource-manager-portal)
- Tránsito y rutas · [Peering](https://learn.microsoft.com/es-es/azure/virtual-network/virtual-network-peering-overview) · [Tránsito de puerta de enlace](https://learn.microsoft.com/es-es/azure/vpn-gateway/vpn-gateway-peering-gateway-transit) · [Rutas efectivas](https://learn.microsoft.com/es-es/azure/virtual-network/virtual-networks-udr-overview)
- Servicios · [Puntos de conexión de servicio](https://learn.microsoft.com/es-es/azure/virtual-network/virtual-network-service-endpoints-overview) · [Puntos privados de Storage](https://learn.microsoft.com/es-es/azure/storage/common/storage-private-endpoints)

### Casos M5

**Caso 1 · Puerta de enlace compartida**

La red central ya permite tránsito por su VPN hacia la sede. La red de desarrollo está emparejada con el centro, carece de puerta propia y debe reutilizar la VPN. ¿Qué falta en su lado del emparejamiento?

- **A.** Usar las puertas de enlace remotas
- **B.** Permitir solo el tráfico reenviado
- **C.** Crear una segunda VPN en desarrollo
- **D.** Vincular una zona DNS privada

<details>
<summary><img src="../assets/botones/pill-desplegar.svg" height="20" align="absmiddle" alt="Desplegar" /> &nbsp;<b>Ver respuesta y explicación de las cuatro opciones</b></summary>

**Respuesta correcta · A**

Permite aprovechar la puerta de enlace anunciada por la red central.

**Por qué se descartan las demás opciones**

- **B.** Esa opción no selecciona la puerta remota para llegar a la sede.
- **C.** Agrega una puerta propia cuando el objetivo es reutilizar la existente.
- **D.** Permite resolver nombres sin proporcionar una ruta hacia la sede.

Microsoft Learn · [Tránsito de puerta de enlace](https://learn.microsoft.com/es-es/azure/vpn-gateway/vpn-gateway-peering-gateway-transit) · [Peering](https://learn.microsoft.com/es-es/azure/virtual-network/virtual-network-peering-overview)

</details>

**Caso 2 · Trabajo itinerante**

Una técnica se conecta a recursos privados desde hoteles. Puede instalar un cliente VPN, pero no controla los routers de esos lugares. ¿Qué conexión debe configurar?

- **A.** VPN de sitio a sitio
- **B.** ExpressRoute
- **C.** VPN de punto a sitio
- **D.** Emparejamiento de redes virtuales

<details>
<summary><img src="../assets/botones/pill-desplegar.svg" height="20" align="absmiddle" alt="Desplegar" /> &nbsp;<b>Ver respuesta y explicación de las cuatro opciones</b></summary>

**Respuesta correcta · C**

El cliente del portátil inicia su propio túnel hacia la puerta de enlace de Azure.

**Por qué se descartan las demás opciones**

- **A.** Requiere un extremo VPN de red administrado en cada ubicación.
- **B.** Necesita un circuito con un proveedor y no resuelve el acceso móvil individual.
- **D.** Conecta redes de Azure y no incorpora directamente un portátil externo.

Microsoft Learn · [VPN Gateway](https://learn.microsoft.com/es-es/azure/vpn-gateway/vpn-gateway-about-vpngateways) · [VPN de punto a sitio](https://learn.microsoft.com/es-es/azure/vpn-gateway/point-to-site-about) · [ExpressRoute](https://learn.microsoft.com/es-es/azure/expressroute/expressroute-introduction) · [Peering](https://learn.microsoft.com/es-es/azure/virtual-network/virtual-network-peering-overview)

</details>

[Volver a M5](#m5) · [Todas las presentaciones](../00-getting-started/temario.md) · [Más casos](../07-practice-exams/README.md#preguntas-por-mapa)

---

## M6

### Distribución del tráfico y diagnóstico

[Día 13](mapas.md#día-13) · [Día 14](mapas.md#día-14) · [Abrir SVG](../assets/mapas/temario-06.svg) · [Practicar](#casos-m6)

**Práctica guiada** · [Load Balancer](../practicas-az/balanceador.md) · [Application Gateway](../practicas-az/aplicacion.md)

**Una aplicación recibe conexiones TCP y peticiones web en dos regiones. ¿Cuándo debe decidir el destino un servidor DNS y cuándo un proxy?**

**Capa 4.** En Load Balancer Standard, el frontend recibe el flujo. La regla de balanceo elige un backend apto según el sondeo. Una regla NAT de entrada dirige el puerto a una instancia concreta y una regla de salida configura SNAT para conexiones salientes. La SKU Basic se retiró el 30 de septiembre de 2025.

**Persistencia.** El cálculo predeterminado usa IP y puerto de origen, IP y puerto de destino y protocolo. La afinidad por IP de cliente usa solo las dos IP. La modalidad de tres elementos añade el protocolo. Si todos los usuarios salen por la misma NAT, la afinidad por IP puede concentrar la carga en un servidor.

**Capa 7 y diagnóstico.** En Application Gateway, el agente de escucha HTTPS usa un certificado. Una regla selecciona el grupo por host o ruta y la configuración de backend define protocolo y puerto. Comprueba la ruta del sondeo y el estado del backend. En Network Watcher usa la comprobación de flujo IP para identificar la regla de seguridad y el salto siguiente para comprobar la ruta.

**Dos regiones.** Traffic Manager responde a la consulta DNS y el cliente conecta al servicio elegido. Con prioridad selecciona el destino disponible de menor número de prioridad. Las respuestas en caché pueden demorar el cambio. Front Door recibe las solicitudes HTTP o HTTPS como proxy global y las reenvía al origen elegido.

![Mapa mental M6 · Distribución del tráfico y diagnóstico](../assets/mapas/temario-06.svg)

<!-- repaso:s06 -->

| Servicio | Cómo decide | Cuándo elegirlo |
| --- | --- | --- |
| Load Balancer | Flujos TCP o UDP | Balancear conexiones regionales |
| Application Gateway | Host o ruta HTTP | Distribuir tráfico web regional |
| Traffic Manager | Respuesta DNS | Elegir un destino sin ser proxy |
| Front Door | Proxy HTTP y HTTPS | Distribuir tráfico web global |

> [!TIP]
> Pregunta si el servicio debe leer la URL y si cruza regiones. Un puerto 443 por sí solo no exige enrutamiento de capa 7.

**Microsoft Learn**

- Flujos y salidas · [Azure Load Balancer](https://learn.microsoft.com/es-es/azure/load-balancer/load-balancer-overview) · [SKU de Load Balancer](https://learn.microsoft.com/es-es/azure/load-balancer/skus) · [Persistencia de sesión](https://learn.microsoft.com/es-es/azure/load-balancer/distribution-mode-concepts) · [Reglas de salida](https://learn.microsoft.com/en-us/azure/load-balancer/outbound-rules)
- Web y DNS · [Application Gateway](https://learn.microsoft.com/es-es/azure/application-gateway/application-gateway-components) · [Traffic Manager](https://learn.microsoft.com/es-es/azure/traffic-manager/traffic-manager-overview) · [Prioridad de Traffic Manager](https://learn.microsoft.com/es-es/azure/traffic-manager/traffic-manager-routing-methods) · [Front Door](https://learn.microsoft.com/es-es/azure/frontdoor/front-door-overview)
- Selección y diagnóstico · [Balanceo en Azure](https://learn.microsoft.com/es-es/azure/architecture/guide/technology-choices/load-balancing-overview) · [Network Watcher](https://learn.microsoft.com/es-es/azure/network-watcher/network-watcher-overview)

### Casos M6

**Caso 1 · Región principal y región de reserva**

Dos regiones tienen extremos públicos supervisados. Para las consultas DNS nuevas se debe elegir siempre el principal mientras esté disponible y usar el secundario si deja de estarlo. El cliente debe conectar directamente al extremo. ¿Qué eliges?

- **A.** Traffic Manager con pesos iguales
- **B.** Front Door con prioridad de origen
- **C.** Traffic Manager por prioridad
- **D.** Application Gateway en la región principal

<details>
<summary><img src="../assets/botones/pill-desplegar.svg" height="20" align="absmiddle" alt="Desplegar" /> &nbsp;<b>Ver respuesta y explicación de las cuatro opciones</b></summary>

**Respuesta correcta · C**

DNS devuelve el extremo disponible de mayor prioridad y el tráfico posterior va al destino.

**Por qué se descartan las demás opciones**

- **A.** Distribuiría consultas entre los dos extremos disponibles incluso con el principal sano.
- **B.** Actúa como proxy web y el cliente debe conectar directamente al extremo seleccionado.
- **D.** Es un proxy regional y dependería de la región que puede fallar.

Microsoft Learn · [Balanceo en Azure](https://learn.microsoft.com/es-es/azure/architecture/guide/technology-choices/load-balancing-overview) · [Traffic Manager](https://learn.microsoft.com/es-es/azure/traffic-manager/traffic-manager-overview) · [Front Door](https://learn.microsoft.com/es-es/azure/frontdoor/front-door-overview) · [Prioridad de Traffic Manager](https://learn.microsoft.com/es-es/azure/traffic-manager/traffic-manager-routing-methods)

</details>

**Caso 2 · Sesiones con puertos cambiantes**

Un cliente abre conexiones TCP y UDP a la misma IP de Load Balancer cambiando el puerto de origen. Con el grupo de servidores estable, necesita afinidad independiente del puerto y del protocolo. ¿Qué eliges?

- **A.** Distribución predeterminada
- **B.** Afinidad por IP de cliente y protocolo
- **C.** Cambiar el intervalo del sondeo
- **D.** Afinidad por IP de cliente

<details>
<summary><img src="../assets/botones/pill-desplegar.svg" height="20" align="absmiddle" alt="Desplegar" /> &nbsp;<b>Ver respuesta y explicación de las cuatro opciones</b></summary>

**Respuesta correcta · D**

Usa las IP de origen y destino, que permanecen constantes en el caso.

**Por qué se descartan las demás opciones**

- **A.** Incluye los puertos y el protocolo al calcular el destino.
- **B.** El protocolo aún diferencia TCP de UDP.
- **C.** Afecta a la comprobación de salud y no a los elementos del cálculo.

Microsoft Learn · [Persistencia de sesión](https://learn.microsoft.com/es-es/azure/load-balancer/distribution-mode-concepts) · [Azure Load Balancer](https://learn.microsoft.com/es-es/azure/load-balancer/load-balancer-overview)

</details>

[Volver a M6](#m6) · [Todas las presentaciones](../00-getting-started/temario.md) · [Más casos](../07-practice-exams/README.md#preguntas-por-mapa)
