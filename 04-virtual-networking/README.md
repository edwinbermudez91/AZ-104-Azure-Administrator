<img src="../assets/titulos/mod-04-header.svg" width="100%" alt="Módulo 04 · Redes Virtuales en Azure" />


> 🧭 **Navegación:** [🏠 Inicio](../README.md) · [⬅️ 03 · Cómputo](../03-compute/README.md) · [🧪 Lab 01](labs/lab-01/README.md) · [✅ Quiz 01](quizzes/quiz-01.md) · [🗓️ Mapas Días 8–14](mapas.md) · [05 · Monitorización y Respaldo ➡️](../05-monitoring-and-backup/README.md)

---

## 🎯 ¿Qué aprenderás en este módulo?

Las redes son la autopista de Azure: conectan tus máquinas virtuales, protegen bases de datos contra internet público y reparten tráfico entre servidores. Aquí aprenderás a diseñar redes seguras desde cero.

> 💡 **Analogía de la ciudad y sus carreteras:**
> - **VNet (Virtual Network)** es tu **urbanización privada** con un rango de direcciones IP (CIDR, ej. `10.10.0.0/16`).
> - **Subnets (Subredes)** son las **calles internas** (ej. calle `web` `10.10.1.0/24` y calle `datos` `10.10.2.0/24`).
> - **NSG (Network Security Group)** es el **guardia de seguridad** que revisa qué puertos entran o salen.
> - **VNet Peering** conecta dos redes por la red troncal de Microsoft mediante direcciones privadas. Para un túnel IPsec entre las redes, estudia VPN Gateway.
> - **Load Balancer / Application Gateway** es el **controlador de tráfico** que reparte clientes entre varios servidores sanos.

---

## 📖 Explicación Detallada Paso a Paso (Para Principiantes)

### Paso 1 · Direccionamiento IP, Subredes y las 5 IPs Reservadas
En Azure, cuando creas una subred `/24` (`256` direcciones), **no puedes usar las 256**. Azure reserva siempre **5 direcciones IP por subred** (`.0`, `.1`, `.2`, `.3` y la última `.255`).
- Ejemplo: una subred `/29` tiene 8 IPs totales, menos 5 reservadas = **solo 3 IPs utilizables**.
- **Regla de oro para conectar VNets:** sus rangos CIDR **nunca pueden solaparse** si planeas unirlas con *VNet Peering*.

```bash
# Crear una VNet con su primera subred en un solo comando
az network vnet create \
  --resource-group "rg-az104-lab-04" \
  --name "vnet-prod" \
  --address-prefix "10.10.0.0/16" \
  --subnet-name "snet-web" \
  --subnet-prefix "10.10.1.0/24"
```

### Paso 2 · NSG (Network Security Group) y ASG
Un **NSG** filtra tráfico mediante reglas con **prioridad** (`100` a `4096`): **el número más bajo gana** (se evalúa primero).
- Se puede asociar a una **Subred** y/o a una **NIC**.
- **Regla clave de tráfico:** para que un paquete **entrante** pase, debe estar permitido tanto en el **NSG de la Subred** como en el **NSG de la NIC** (se evalúan ambos).
- **ASG (Application Security Group):** etiqueta lógica para agrupar VMs (ej. `asg-web`) y escribir reglas limpias sin depender de IPs fijas.

### Paso 3 · Conectar Redes y Controlar Rutas (`Peering` y `UDR`)
- **VNet Peering** conecta dos redes directamente. Con enlaces A–B y B–C, comunicar A con C requiere un enlace directo adicional o una ruta de tránsito configurada.
- **UDR (User-Defined Routes / Route Tables):** cambia la ruta por defecto para enviar tráfico hacia un **NVA / Azure Firewall** (`Next hop: Virtual appliance`). Si hay dos rutas, **gana el prefijo más específico** (ej. `/24` gana sobre `/16` o `0.0.0.0/0`).

### Paso 4 · DNS Privado, Service Endpoints y Private Endpoints
- **Azure Private DNS Zone:** resuelve nombres internos como `bd.privado.internal` a IPs privadas de tu VNet sin mantener servidores DNS propios.
- **Service Endpoint:** mantiene el tráfico hacia Azure Storage/SQL dentro del backbone de Azure usando la **IP pública** del servicio.
- **Private Endpoint** proporciona una IP privada para llegar a un servicio mediante Private Link. En Storage, revisa por separado el acceso público y la resolución DNS.

### Paso 5 · Balanceo de Carga y Acceso Seguro (`Bastion` + `Network Watcher`)
- **Azure Load Balancer (Capa 4 — TCP/UDP):** ultra rápido, balancea por IP y puerto (`Standard` soporta zonas y exige reglas NSG explícitas).
- **Application Gateway** puede dirigir solicitudes HTTP o HTTPS según la URL. Para inspección con un firewall de aplicaciones web, comprueba la configuración de WAF.
- **Azure Bastion** permite acceder a las VM por SSH o RDP sin asignar una IP pública a cada VM.
- **Network Watcher:** herramientas **IP Flow Verify** (¿qué regla NSG bloqueó?), **Next Hop** y **Connection Troubleshoot** para diagnosticar fallos de red en segundos.

---

## ⚠️ Errores Típicos de Principiante
1. **Reservar una subred demasiado pequeña para Bastion dedicado.** Los despliegues dedicados nuevos requieren `AzureBastionSubnet` de tamaño /26 o mayor. Developer utiliza infraestructura compartida.
2. **Olvidar que los NSGs se evalúan en ambos niveles:** abrir el puerto `:80` en el NSG de la NIC no sirve si el NSG de la Subred lo bloquea.
3. **Asumir que el peering aporta tránsito automático.** Si el tráfico debe atravesar un dispositivo en la red central, revisa las rutas de ida y vuelta y el reenvío.

---

## 🧪 Práctica y Recursos del Módulo
- 🛠️ **Laboratorios guiados (3 prácticas paso a paso):**
  1. [Lab 01 — VNet, Subredes y NSG](labs/lab-01/README.md)
  2. [Lab 02 — VNet Peering y Reglas NSG por Prioridad](labs/lab-02/README.md)
  3. [Lab 03 — Private DNS Zone y Tabla de Rutas (UDR)](labs/lab-03/README.md)
- ✅ **Autoevaluación:** [Quiz 01 — Redes virtuales](quizzes/quiz-01.md)
- 🗓️ **Tarjetas de 28 días:** [Mapas de teoría (Días 8 a 14)](mapas.md) · [Calendario completo](../00-getting-started/mapas-mentales.md#calendario)
- **Mapas por presentación** · [M4 · Direcciones IP, seguridad y DNS](temario.md#m4) · [M5 · Conectividad entre sedes y redes](temario.md#m5) · [M6 · Distribución del tráfico y diagnóstico](temario.md#m6)
- **Prácticas con PowerShell 7** · [Prioridad de NSG](../practicas-az/nsg.md) · [Peering global](../practicas-az/peering.md) · [Subred y Blob](../practicas-az/storage.md) · [Load Balancer](../practicas-az/balanceador.md) · [Application Gateway](../practicas-az/aplicacion.md) · [Bastion](../practicas-az/bastion.md)
- 💻 **Comandos rápidos:** [Cheat Sheet Azure CLI](../08-cheat-sheets/azure-cli.md)
- 📚 **Microsoft Learn:** [Virtual Network](https://learn.microsoft.com/es-es/azure/virtual-network/virtual-networks-overview) · [Private Link](https://learn.microsoft.com/es-es/azure/private-link/private-endpoint-overview) · [Load Balancer vs App Gateway](https://learn.microsoft.com/es-es/azure/architecture/guide/technology-choices/load-balancing-overview)

---

## 🧠 Mapa mental del módulo 04

![Mapa mental de Redes virtuales](../assets/mapas/modulo-04.svg)

[Abrir el mapa a tamaño completo](../assets/mapas/modulo-04.svg) · [Resolver las dos preguntas del módulo](#preguntas-az-104-del-módulo-04) · [Consultar el calendario](../00-getting-started/mapas-mentales.md#calendario)

<!-- repaso:m04 -->
### Cómo se relacionan los componentes

El **DNS** convierte el nombre en una dirección IP. La tabla de rutas indica por dónde saldrá el tráfico. Los grupos de seguridad de red (NSG) permiten o deniegan conexiones. Aunque el paquete llegue a la máquina virtual, todavía deben responder el puerto y la aplicación. Usa una prueba distinta para cada hipótesis.

| Síntoma | Qué revisar | Comprobación |
| --- | --- | --- |
| Nombre con IP errónea | DNS privado | Registro y vínculo con la VNet |
| Destino inalcanzable | Ruta efectiva | Siguiente salto desde el origen |
| Puerto bloqueado | Reglas de seguridad | NSG de la subred y de la interfaz |
| Servidor excluido | Sondeo de Load Balancer | Puerto y respuesta de la aplicación |

> [!TIP]
> Si la IP funciona y el nombre falla, empieza por DNS. Si el nombre resuelve bien, sigue la ruta y evalúa la conexión con su puerto real.

Microsoft Learn · [Diagnóstico](https://learn.microsoft.com/es-es/azure/network-watcher/network-watcher-overview) · [Reglas de red](https://learn.microsoft.com/es-es/azure/virtual-network/network-security-group-how-it-works) · [Sondeos](https://learn.microsoft.com/es-es/azure/load-balancer/load-balancer-custom-probe-overview)

**Si una aplicación falla por nombre, ¿cómo comprobarías la IP, la ruta y las reglas de seguridad?** Intenta responder de memoria. Después abre el mapa del tema o resuelve el caso para comprobar tu respuesta con Microsoft Learn.

### Preguntas AZ-104 del módulo 04

Elige una sola opción en cada caso antes de desplegar la respuesta.

**Caso 1 · Dos servicios en el mismo dominio**

Una empresa publica /api y /fotos en el mismo dominio y puerto HTTPS. Cada ruta debe llegar a un grupo de servidores diferente. ¿Qué componente de Azure puede tomar esa decisión por solicitud?

- **A.** Load Balancer público con dos reglas TCP
- **B.** Dos registros A para tienda.example
- **C.** Application Gateway con enrutamiento basado en rutas
- **D.** Load Balancer interno con sondeos HTTP

<details>
<summary><img src="../assets/botones/pill-desplegar.svg" height="20" align="absmiddle" alt="Desplegar" /> &nbsp;<b>Ver respuesta y explicación de las cuatro opciones</b></summary>

**Respuesta correcta · C**

Puede examinar la ruta HTTP y enviar cada solicitud al grupo que corresponde.

**Por qué se descartan las demás opciones**

- **A.** Las dos solicitudes usan la misma IP y puerto. Una regla TCP no examina la ruta HTTP.
- **B.** DNS devuelve direcciones para el nombre y desconoce la ruta de la solicitud.
- **D.** Un sondeo HTTP determina el estado de los servidores. No dirige las solicitudes de los usuarios por URL.

Microsoft Learn · [Equilibrio de carga](https://learn.microsoft.com/es-es/azure/architecture/guide/technology-choices/load-balancing-overview) · [Azure Load Balancer](https://learn.microsoft.com/es-es/azure/load-balancer/load-balancer-overview) · [DNS privado](https://learn.microsoft.com/es-es/azure/dns/private-dns-overview) · [Azure DNS](https://learn.microsoft.com/es-es/azure/dns/dns-overview)

</details>

**Caso 2 · Descargas por una red privada**

Una VM con Storage Blob Data Reader descarga por IP pública. La organización quiere usar una IP privada para Blob y eliminar el acceso público de la cuenta. ¿Qué conjunto de cambios cumple ambos requisitos?

- **A.** Crear el punto privado de Blob, validar DNS privado y deshabilitar el acceso público
- **B.** Habilitar un punto de servicio y permitir la subred
- **C.** Crear solo el punto privado de Blob
- **D.** Deshabilitar el acceso público y ampliar el rol de datos

<details>
<summary><img src="../assets/botones/pill-desplegar.svg" height="20" align="absmiddle" alt="Desplegar" /> &nbsp;<b>Ver respuesta y explicación de las cuatro opciones</b></summary>

**Respuesta correcta · A**

El cliente resolverá el nombre a una IP privada y la cuenta dejará de aceptar tráfico por el punto público.

**Por qué se descartan las demás opciones**

- **B.** Limita el origen, pero el destino del servicio conserva su dirección pública.
- **C.** El punto público podría seguir habilitado. También falta comprobar cómo resuelve el nombre el cliente.
- **D.** Un rol más amplio no crea el camino privado necesario para llegar a Storage.

Microsoft Learn · [Private Link para Storage](https://learn.microsoft.com/es-es/azure/storage/common/storage-private-endpoints) · [Roles de acceso a blobs](https://learn.microsoft.com/es-es/azure/storage/blobs/assign-azure-role-data-access) · [Reglas de red de Storage](https://learn.microsoft.com/es-es/azure/storage/common/storage-network-security)

</details>

| Día | Mapa mental | Práctica |
| --- | --- | --- |
| 8 | [Red virtual, subredes e IP](../assets/mapas/dia-08.svg) | [Caso guiado](mapas.md#día-8) · [Preguntas AZ-104](mapas.md#preguntas-az-104-del-día-8) |
| 9 | [Reglas efectivas de NSG y ASG](../assets/mapas/dia-09.svg) | [Caso guiado](mapas.md#día-9) · [Preguntas AZ-104](mapas.md#preguntas-az-104-del-día-9) |
| 10 | [Emparejamiento de redes](../assets/mapas/dia-10.svg) | [Caso guiado](mapas.md#día-10) · [Preguntas AZ-104](mapas.md#preguntas-az-104-del-día-10) |
| 11 | [Rutas definidas por el usuario](../assets/mapas/dia-11.svg) | [Caso guiado](mapas.md#día-11) · [Preguntas AZ-104](mapas.md#preguntas-az-104-del-día-11) |
| 12 | [DNS privado y acceso a servicios](../assets/mapas/dia-12.svg) | [Caso guiado](mapas.md#día-12) · [Preguntas AZ-104](mapas.md#preguntas-az-104-del-día-12) |
| 13 | [Balanceo de carga](../assets/mapas/dia-13.svg) | [Caso guiado](mapas.md#día-13) · [Preguntas AZ-104](mapas.md#preguntas-az-104-del-día-13) |
| 14 | [Bastion y diagnóstico de red](../assets/mapas/dia-14.svg) | [Caso guiado](mapas.md#día-14) · [Preguntas AZ-104](mapas.md#preguntas-az-104-del-día-14) |

---

<div align="center">

[⬅️ 03 · Cómputo](../03-compute/README.md) · [🏠 Inicio](../README.md) · [05 · Monitorización y Respaldo ➡️](../05-monitoring-and-backup/README.md)

</div>
