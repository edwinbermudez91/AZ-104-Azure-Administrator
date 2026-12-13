# 04 · Redes Virtuales en Azure (15–20 % del examen AZ-104)

> 🧭 **Navegación:** [🏠 Inicio](../README.md) · [⬅️ 03 · Cómputo](../03-compute/README.md) · [🧪 Lab 01](labs/lab-01/README.md) · [✅ Quiz 01](quizzes/quiz-01.md) · [🗓️ Mapas Días 8–14](mapas.md) · [05 · Monitorización y Respaldo ➡️](../05-monitoring-and-backup/README.md)

---

## 🎯 ¿Qué aprenderás en este módulo?

Las redes son la autopista de Azure: conectan tus máquinas virtuales, protegen bases de datos contra internet público y reparten tráfico entre servidores. Aquí aprenderás a diseñar redes seguras desde cero.

> 💡 **Analogía de la ciudad y sus carreteras:**
> - **VNet (Virtual Network)** es tu **urbanización privada** con un rango de direcciones IP (CIDR, ej. `10.10.0.0/16`).
> - **Subnets (Subredes)** son las **calles internas** (ej. calle `web` `10.10.1.0/24` y calle `datos` `10.10.2.0/24`).
> - **NSG (Network Security Group)** es el **guardia de seguridad** que revisa qué puertos entran o salen.
> - **VNet Peering** es un **túnel privado directo** entre dos urbanizaciones sin pasar por internet.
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
- **VNet Peering:** conecta dos VNets (en la misma región o entre regiones con *Global Peering*) por la red privada troncal de Microsoft. **No es transitivo:** si `A ↔ B` y `B ↔ C`, `A` no llega a `C` salvo que configures un enrutador/Firewall en `B`.
- **UDR (User-Defined Routes / Route Tables):** cambia la ruta por defecto para enviar tráfico hacia un **NVA / Azure Firewall** (`Next hop: Virtual appliance`). Si hay dos rutas, **gana el prefijo más específico** (ej. `/24` gana sobre `/16` o `0.0.0.0/0`).

### Paso 4 · DNS Privado, Service Endpoints y Private Endpoints
- **Azure Private DNS Zone:** resuelve nombres internos como `bd.privado.internal` a IPs privadas de tu VNet sin mantener servidores DNS propios.
- **Service Endpoint:** mantiene el tráfico hacia Azure Storage/SQL dentro del backbone de Azure usando la **IP pública** del servicio.
- **Private Endpoint (Private Link):** le da al servicio PaaS (Storage, SQL, Key Vault) una **IP privada real dentro de tu subred** (`10.10.2.5`). Es el estándar empresarial para cerrar acceso público por completo.

### Paso 5 · Balanceo de Carga y Acceso Seguro (`Bastion` + `Network Watcher`)
- **Azure Load Balancer (Capa 4 — TCP/UDP):** ultra rápido, balancea por IP y puerto (`Standard` soporta zonas y exige reglas NSG explícitas).
- **Application Gateway (Capa 7 — HTTP/HTTPS):** entiende URLs (`/api`, `/imagenes`), cookies, TLS termination y trae **WAF** (Web Application Firewall).
- **Azure Bastion:** te da acceso SSH/RDP seguro **directo desde el navegador por HTTPS (:443)** sin exponer los puertos `22` ni `3389` a internet (requiere una subred llamada exactamente `AzureBastionSubnet`).
- **Network Watcher:** herramientas **IP Flow Verify** (¿qué regla NSG bloqueó?), **Next Hop** y **Connection Troubleshoot** para diagnosticar fallos de red en segundos.

---

## ⚠️ Errores Típicos de Principiante
1. **Crear `AzureBastionSubnet` con otro nombre o tamaño `/28`:** debe llamarse exactamente `AzureBastionSubnet` y tener al menos `/26`.
2. **Olvidar que los NSGs se evalúan en ambos niveles:** abrir el puerto `:80` en el NSG de la NIC no sirve si el NSG de la Subred lo bloquea.
3. **Asumir que VNet Peering es transitivo:** `A → B → C` requiere VPN Gateway (`Allow Gateway Transit`) o una NVA con UDR.

---

## 🧪 Práctica y Recursos del Módulo
- 🛠️ **Laboratorios guiados (3 prácticas paso a paso):**
  1. [Lab 01 — VNet, Subredes y NSG](labs/lab-01/README.md)
  2. [Lab 02 — VNet Peering y Reglas NSG por Prioridad](labs/lab-02/README.md)
  3. [Lab 03 — Private DNS Zone y Tabla de Rutas (UDR)](labs/lab-03/README.md)
- ✅ **Autoevaluación:** [Quiz 01 — Redes virtuales](quizzes/quiz-01.md)
- 🗓️ **Tarjetas de 28 días:** [Mapas de teoría (Días 8 a 14)](mapas.md) · [Calendario completo](../00-getting-started/mapas-mentales.md#calendario)
- 💻 **Comandos rápidos:** [Cheat Sheet Azure CLI](../08-cheat-sheets/azure-cli.md)
- 📚 **Microsoft Learn:** [Virtual Network](https://learn.microsoft.com/es-es/azure/virtual-network/virtual-networks-overview) · [Private Link](https://learn.microsoft.com/es-es/azure/private-link/private-endpoint-overview) · [Load Balancer vs App Gateway](https://learn.microsoft.com/es-es/azure/architecture/guide/technology-choices/load-balancing-overview)

---

## 🧠 Mapa Mental del Módulo 04

```mermaid
mindmap
  root((04 · Redes Virtuales))
    Base IP y Subredes
      CIDR sin solapamiento
      5 IPs reservadas por subred
    Seguridad y Rutas
      NSG · Prioridad menor gana
      Subred + NIC ambos filtran
      ASG · Agrupación lógica
      UDR · Prefijo más largo gana
    Conectividad Privada
      VNet Peering · No transitivo
      Private DNS Zone
      Service Endpoint vs Private Endpoint
    Tráfico y Diagnóstico
      Load Balancer L4 TCP/UDP
      Application Gateway L7 HTTP + WAF
      Azure Bastion · AzureBastionSubnet
      Network Watcher · IP Flow y Next Hop
```

---

## 🎧 Estudio Interactivo con NotebookLM (`notellm`)

1. Abre [**NotebookLM**](https://notebooklm.google.com/) y carga `04-virtual-networking/README.md` y `04-virtual-networking/mapas.md`.
2. Activa el **Mapa mental** para visualizar la diferencia entre Peering, UDR, Service Endpoint y Private Endpoint.
3. Usa este prompt interactivo en el chat de NotebookLM:

```text
Actúa como instructor de redes AZ-104. Usando mis fuentes del Módulo 04 (Redes Virtuales):
1. Explícame con un ejemplo numérico cómo se calculan las 5 IPs reservadas y qué regla gana en un NSG o tabla de rutas (UDR).
2. Hazme 4 preguntas de diagnóstico real (con Network Watcher, Azure Bastion, Private Endpoint y Load Balancer vs Application Gateway) y espera mi respuesta antes de corregirme.
```

---

<div align="center">

[⬅️ 03 · Cómputo](../03-compute/README.md) · [🏠 Inicio](../README.md) · [05 · Monitorización y Respaldo ➡️](../05-monitoring-and-backup/README.md)

</div>
