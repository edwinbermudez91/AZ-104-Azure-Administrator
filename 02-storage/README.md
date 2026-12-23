# 02 · Almacenamiento en Azure (15–20 % del examen AZ-104)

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
- 💻 **Comandos rápidos:** [Cheat Sheet Azure CLI](../08-cheat-sheets/azure-cli.md)
- 📚 **Microsoft Learn:** [Redundancia de Azure Storage](https://learn.microsoft.com/es-es/azure/storage/common/storage-redundancy) · [Acceso a blobs con Entra ID](https://learn.microsoft.com/es-es/azure/storage/blobs/assign-azure-role-data-access)

---

## 🧠 Mapa mental del módulo 02

![Mapa mental de Almacenamiento](../assets/mapas/modulo-02.svg)

[Abrir el mapa a tamaño completo](../assets/mapas/modulo-02.svg) · [Consultar el calendario](../00-getting-started/mapas-mentales.md#calendario)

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

| Día | Mapa mental | Práctica |
| --- | --- | --- |
| 4 | [Acceso a Azure Storage](../assets/mapas/dia-04.svg) | [Resolver el caso](mapas.md#día-4) |
| 5 | [Cuenta y redundancia](../assets/mapas/dia-05.svg) | [Resolver el caso](mapas.md#día-5) |
| 6 | [Azure Files y Blob Storage](../assets/mapas/dia-06.svg) | [Resolver el caso](mapas.md#día-6) |

---

<div align="center">

[⬅️ 01 · Identidad](../01-identity-and-governance/README.md) · [🏠 Inicio](../README.md) · [03 · Cómputo ➡️](../03-compute/README.md)

</div>
