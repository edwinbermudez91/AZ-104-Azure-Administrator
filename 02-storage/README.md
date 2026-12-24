<img src="../assets/titulos/mod-02-header.svg" width="100%" alt="Módulo 02 · Almacenamiento en Azure" />


> 🧭 **Navegación:** [🏠 Inicio](../README.md) · [⬅️ 01 · Identidad](../01-identity-and-governance/README.md) · [🧪 Lab 01](labs/lab-01/README.md) · [✅ Quiz 01](quizzes/quiz-01.md) · [🗓️ Mapas Días 4–6](mapas.md) · [03 · Cómputo ➡️](../03-compute/README.md)

---

## 🎯 ¿Qué aprenderás en este módulo?

Toda aplicación necesita guardar archivos, imágenes, respaldos o carpetas compartidas. En este módulo aprenderás cómo funciona **Azure Storage**, cómo elegir la redundancia correcta para no perder datos y cómo controlar el acceso de forma segura.

> 💡 **Analogía rápida:**
> Una **Storage Account** es como una **bodega logística**:
> - **Blob Storage** son cajas sueltas en estanterías (fotos, PDFs, videos, backups).
> - **Azure Files** son carpetas compartidas en red (se montan como unidad `Z:` en Windows o `/mnt` en Linux vía SMB/NFS).
> - **Redundancia (`LRS/ZRS/GRS`)** decide cuántas copias existen y en cuántos edificios o ciudades se guardan.

---

## 📖 Explicación Detallada Paso a Paso (Para Principiantes)

### Paso 1 · Crear y Nombrar una Storage Account
El nombre de una Storage Account tiene reglas estrictas (muy evaluadas en el examen):
- Debe ser **único en todo Azure** (forma parte de la URL `https://<nombre>.blob.core.windows.net`).
- Entre **3 y 24 caracteres**, **solo minúsculas y números** (sin guiones ni mayúsculas).

```bash
# Crear una cuenta de almacenamiento estándar con redundancia LRS
az storage account create \
  --name "staz104demo001" \
  --resource-group "rg-az104-lab-02" \
  --location "eastus" \
  --sku Standard_LRS \
  --kind StorageV2
```

### Paso 2 · Elegir la Redundancia Correcta (¡Cuántas copias y dónde!)
| Redundancia | Copias | Qué fallo tolera | Cuándo usarla |
| :--- | :---: | :--- | :--- |
| **LRS** (*Locally Redundant*) | 3 | Fallo de disco o rack dentro de **1 datacenter** | Labs, dev/test o datos reconstruibles (más barata). |
| **ZRS** | 3 | Interrupción de una zona de la región primaria | Mantener acceso ante fallos de zona. |
| **GRS** | 6 | Réplica asíncrona en otra región | Recuperar el servicio tras una conmutación regional. |
| **GZRS** | 6 | Distribución por zonas y réplica geográfica asíncrona | Combinar protección zonal con recuperación regional. |

*(Nota: las variantes **RA-GRS** y **RA-GZRS** añaden acceso de **solo lectura** a la región secundaria sin esperar un failover).*

### Paso 3 · Servicios y Capas de Acceso en Blob Storage
Dentro de **Blob Storage** creas **Containers** (carpetas raíz) y subes **Blobs** (archivos). Para ahorrar costos, cada blob tiene un **Access Tier**:
- **Hot:** archivos que lees todos los días (almacenamiento más caro, lectura muy barata).
- **Cool y Cold** mantienen los datos en línea. En cuentas estándar de uso general v2, eliminarlos antes de 30 o 90 días, respectivamente, puede generar cargos.
- **Archive** requiere rehidratación para leer el contenido. Eliminar o cambiar de nivel antes de 180 días puede generar un cargo por eliminación anticipada.
- **Lifecycle Management:** reglas automáticas para mover blobs de *Hot → Cool → Archive → Delete* según su antigüedad.

### Paso 4 · Seguridad y Control de Acceso (¡Clave en AZ-104!)
Para acceder a un archivo en Azure Storage siempre pasan **2 filtros**:
1. **Capa de Red:** Firewall de la Storage Account (¿tu IP pública o VNet tiene permiso de llegar? ¿Usas *Private Endpoint*?).
2. **Capa de Autorización (¿Cómo te identificas?):**
   - **Access Keys (Llaves compartidas):** dan **control total** sobre toda la cuenta (evita compartirlas).
   - **SAS (Shared Access Signature):** un enlace temporal firmado con fecha de expiración, permisos limitados (ej. solo `Read`) e IP opcional.
   - **Microsoft Entra ID y roles de datos** permiten limitar el acceso por ámbito. Para leer el contenido de blobs usa Storage Blob Data Reader. Para Azure Files con SMB comprueba los permisos del recurso compartido y los del sistema de archivos.

### Paso 5 · Protección contra Borrado Accidental
- **Soft Delete (Blobs / Containers / File Shares):** envía lo borrado a una "papelera" durante X días (ej. 7–365) para poder restaurarlo.
- **Versioning (Versionado):** guarda versiones anteriores cada vez que sobrescribes un blob.
- **Immutable Storage (WORM):** impide modificar o borrar datos por cumplimiento legal incluso a administradores.

---

## ⚠️ Errores Típicos de Principiante
1. **Confundir administración y acceso a los datos.** Para leer blobs con Entra ID puedes usar Storage Blob Data Reader. Para subirlos, Storage Blob Data Contributor incluye escritura. Reader y Contributor por sí solos no conceden esos permisos de datos mediante Entra ID.
2. **Poner mayúsculas o guiones en el nombre de la Storage Account:** Azure rechazará el comando inmediatamente.
3. **Intentar leer un blob archivado de inmediato.** Primero rehidrátalo a un nivel en línea compatible y espera a que finalice el proceso.

---

## 🧪 Práctica y Recursos del Módulo
- 🛠️ **Laboratorios guiados (3 prácticas paso a paso):**
  1. [Lab 01 — Storage Account Segura (`TLS 1.2`)](labs/lab-01/README.md)
  2. [Lab 02 — Blob Storage, RBAC de Datos y SAS Temporal](labs/lab-02/README.md)
  3. [Lab 03 — Azure Files, Soft Delete y Ciclo de Vida](labs/lab-03/README.md)
- ✅ **Autoevaluación:** [Quiz 01 — Almacenamiento](quizzes/quiz-01.md)
- 🗓️ **Tarjetas de 28 días:** [Mapas de teoría (Días 4 a 6)](mapas.md) · [Calendario completo](../00-getting-started/mapas-mentales.md#calendario)
- **Mapas por presentación** · [M7 · Servicios, cifrado y acceso a Storage](temario.md#m7)
- **Prácticas con PowerShell 7** · [Subred y Blob](../practicas-az/storage.md)
- 💻 **Comandos rápidos:** [Cheat Sheet Azure CLI](../08-cheat-sheets/azure-cli.md)
- 📚 **Microsoft Learn:** [Redundancia de Azure Storage](https://learn.microsoft.com/es-es/azure/storage/common/storage-redundancy) · [Acceso a blobs con Entra ID](https://learn.microsoft.com/es-es/azure/storage/blobs/assign-azure-role-data-access)

---

## 🧠 Mapa mental del módulo 02

![Mapa mental de Almacenamiento](../assets/mapas/modulo-02.svg)

[Abrir el mapa a tamaño completo](../assets/mapas/modulo-02.svg) · [Resolver las dos preguntas del módulo](#preguntas-az-104-del-módulo-02) · [Consultar el calendario](../00-getting-started/mapas-mentales.md#calendario)

<!-- repaso:m02 -->
### Cómo se relacionan los componentes

La **cuenta** agrupa servicios y permite configurar la red y la redundancia. Blob organiza objetos en contenedores. Files ofrece recursos compartidos. Primero identifica qué consume la aplicación. Después comprueba cómo debe acceder y qué tipo de pérdida necesitas cubrir.

| Requisito | Componente | Pista para decidir |
| --- | --- | --- |
| Objetos por HTTP | Blob Storage | Contenedores, blobs y niveles de acceso |
| Carpeta compartida | Azure Files | Acceso mediante SMB o NFS compatible |
| Fallo de una zona | ZRS o GZRS | Copias en zonas de la región primaria |
| Sobrescritura | Versiones de blobs | Recuperar el contenido anterior |
| Borrado accidental | Eliminación temporal | Restaurar antes de vencer la retención |

> [!TIP]
> Una réplica también puede reflejar un borrado. Para volver al estado de ayer, busca una versión, una instantánea o una copia disponible.

Microsoft Learn · [Redundancia](https://learn.microsoft.com/es-es/azure/storage/common/storage-redundancy) · [Protección de blobs](https://learn.microsoft.com/es-es/azure/storage/blobs/data-protection-overview) · [Instantáneas de Files](https://learn.microsoft.com/es-es/azure/storage/files/storage-snapshots-files)

**¿Qué opción protege los datos si se pierde una zona y cuál permite recuperarlos si se borran?** Intenta responder de memoria. Después abre el mapa del tema o resuelve el caso para comprobar tu respuesta con Microsoft Learn.

### Preguntas AZ-104 del módulo 02

Elige una sola opción en cada caso antes de desplegar la respuesta.

**Caso 1 · Informes de un cliente**

Una aplicación con identidad administrada utiliza Entra ID y la API de Blob. Necesita listar y descargar los informes de un único contenedor. La red está autorizada. ¿Qué rol y ámbito minimizan el acceso?

- **A.** Storage Blob Data Reader en el contenedor
- **B.** Reader en la cuenta
- **C.** Storage Blob Data Contributor en el contenedor
- **D.** Storage Blob Data Reader en la cuenta

<details>
<summary><img src="../assets/botones/pill-desplegar.svg" height="20" align="absmiddle" alt="Desplegar" /> &nbsp;<b>Ver respuesta y explicación de las cuatro opciones</b></summary>

**Respuesta correcta · A**

Proporciona lectura de los blobs y limita el alcance al contenedor indicado.

**Por qué se descartan las demás opciones**

- **B.** Permite consultar la configuración de la cuenta, pero no leer los blobs mediante Entra ID.
- **C.** También permite escribir y eliminar datos.
- **D.** Abarca otros contenedores de la cuenta.

Microsoft Learn · [Roles de acceso a blobs](https://learn.microsoft.com/es-es/azure/storage/blobs/assign-azure-role-data-access) · [Roles de almacenamiento](https://learn.microsoft.com/es-es/azure/role-based-access-control/built-in-roles/storage) · [Ámbitos de Azure RBAC](https://learn.microsoft.com/es-es/azure/role-based-access-control/scope-overview)

</details>

**Caso 2 · Sobrescritura de contratos**

Un proceso sustituye por error un contrato cada viernes. Debes recuperar el contenido anterior de un blob sin depender de una acción manual antes de cada escritura. La cuenta admite todas las opciones. ¿Qué habilitas de antemano?

- **A.** ZRS
- **B.** Replicación de objetos a otra cuenta como única protección
- **C.** Control de versiones de blobs
- **D.** Eliminación temporal de contenedores

<details>
<summary><img src="../assets/botones/pill-desplegar.svg" height="20" align="absmiddle" alt="Desplegar" /> &nbsp;<b>Ver respuesta y explicación de las cuatro opciones</b></summary>

**Respuesta correcta · C**

Conserva versiones previas que puedes identificar y copiar sobre la versión actual.

**Por qué se descartan las demás opciones**

- **A.** Mantiene copias entre zonas del estado actual, incluida la actualización accidental.
- **B.** Copia cambios a otro destino. La replicación por sí sola no define qué estado anterior restaurar.
- **D.** Se aplica al borrado del contenedor. En este caso sigue existiendo.

Microsoft Learn · [Redundancia de Storage](https://learn.microsoft.com/es-es/azure/storage/common/storage-redundancy) · [Protección de blobs](https://learn.microsoft.com/es-es/azure/storage/blobs/data-protection-overview) · [Replicación de objetos](https://learn.microsoft.com/es-es/azure/storage/blobs/object-replication-overview)

</details>

| Día | Mapa mental | Práctica |
| --- | --- | --- |
| 4 | [Acceso a Azure Storage](../assets/mapas/dia-04.svg) | [Caso guiado](mapas.md#día-4) · [Preguntas AZ-104](mapas.md#preguntas-az-104-del-día-4) |
| 5 | [Cuenta y redundancia](../assets/mapas/dia-05.svg) | [Caso guiado](mapas.md#día-5) · [Preguntas AZ-104](mapas.md#preguntas-az-104-del-día-5) |
| 6 | [Azure Files y Blob Storage](../assets/mapas/dia-06.svg) | [Caso guiado](mapas.md#día-6) · [Preguntas AZ-104](mapas.md#preguntas-az-104-del-día-6) |

---

<div align="center">

[⬅️ 01 · Identidad](../01-identity-and-governance/README.md) · [🏠 Inicio](../README.md) · [03 · Cómputo ➡️](../03-compute/README.md)

</div>
