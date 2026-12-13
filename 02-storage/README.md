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
| **ZRS** (*Zone-Redundant*) | 3 | Caída completa de **1 Availability Zone** (edificio) | Producción crítica dentro de la misma región. |
| **GRS** (*Geo-Redundant*) | 6 | Caída de **toda una región** (3 LRS local + 3 en región par) | Continuidad regional / desastres naturales. |
| **GZRS** (*Geo-Zone-Redundant*) | 6 | Caída de zona **y** caída de región (3 ZRS + 3 en región par) | Máxima disponibilidad y durabilidad. |

*(Nota: las variantes **RA-GRS** y **RA-GZRS** añaden acceso de **solo lectura** a la región secundaria sin esperar un failover).*

### Paso 3 · Servicios y Capas de Acceso en Blob Storage
Dentro de **Blob Storage** creas **Containers** (carpetas raíz) y subes **Blobs** (archivos). Para ahorrar costos, cada blob tiene un **Access Tier**:
- **Hot:** archivos que lees todos los días (almacenamiento más caro, lectura muy barata).
- **Cool (mín. 30 días) / Cold (mín. 90 días):** respaldos recientes o logs que casi no abres.
- **Archive (mín. 180 días):** archivos históricos/legales; **no se pueden leer al instante** (requieren *rehidratación*, que tarda horas).
- **Lifecycle Management:** reglas automáticas para mover blobs de *Hot → Cool → Archive → Delete* según su antigüedad.

### Paso 4 · Seguridad y Control de Acceso (¡Clave en AZ-104!)
Para acceder a un archivo en Azure Storage siempre pasan **2 filtros**:
1. **Capa de Red:** Firewall de la Storage Account (¿tu IP pública o VNet tiene permiso de llegar? ¿Usas *Private Endpoint*?).
2. **Capa de Autorización (¿Cómo te identificas?):**
   - **Access Keys (Llaves compartidas):** dan **control total** sobre toda la cuenta (evita compartirlas).
   - **SAS (Shared Access Signature):** un enlace temporal firmado con fecha de expiración, permisos limitados (ej. solo `Read`) e IP opcional.
   - **Microsoft Entra ID + RBAC de datos:** la opción más segura. *Ojo:* el rol `Reader` solo deja ver la cuenta en el Portal; para leer archivos necesitas un rol de datos como **`Storage Blob Data Reader`** o **`Storage Blob Data Contributor`**.

### Paso 5 · Protección contra Borrado Accidental
- **Soft Delete (Blobs / Containers / File Shares):** envía lo borrado a una "papelera" durante X días (ej. 7–365) para poder restaurarlo.
- **Versioning (Versionado):** guarda versiones anteriores cada vez que sobrescribes un blob.
- **Immutable Storage (WORM):** impide modificar o borrar datos por cumplimiento legal incluso a administradores.

---

## ⚠️ Errores Típicos de Principiante
1. **Dar rol `Contributor` y no poder ver blobs con Entra ID:** `Contributor` es plano de administración; para leer/subir blobs se requiere `Storage Blob Data Contributor` o `Reader`.
2. **Poner mayúsculas o guiones en el nombre de la Storage Account:** Azure rechazará el comando inmediatamente.
3. **Intentar leer un blob en capa `Archive`:** primero debes cambiarlo a `Hot` o `Cool` (*rehydrate*).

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

## 🧠 Mapa Mental del Módulo 02

```mermaid
mindmap
  root((02 · Azure Storage))
    Servicios Principales
      Blob Storage · Objetos no estructurados
      Azure Files · Carpetas SMB y NFS
      Queues y Tables · Mensajes y NoSQL simple
    Redundancia y Costos
      LRS · 1 datacenter 3 copias
      ZRS · 3 zonas en 1 región
      GRS y GZRS · 2 regiones 6 copias
      Tiers · Hot · Cool · Cold · Archive
    Acceso y Seguridad
      Filtro 1 · Firewall VNet y Private Endpoint
      Filtro 2 · RBAC Datos vs SAS vs Access Keys
      Soft Delete · Versioning · Inmutabilidad
    Herramientas
      Azure CLI y AzCopy
      Lifecycle Management automático
```

---

## 🎧 Estudio Interactivo con NotebookLM (`notellm`)

1. Abre [**NotebookLM**](https://notebooklm.google.com/) y carga `02-storage/README.md` y `02-storage/mapas.md`.
2. Genera el **Mapa mental** automático para explorar los tipos de redundancia, capas de acceso y métodos de autenticación.
3. Usa este prompt interactivo en el chat de NotebookLM:

```text
Actúa como tutor de AZ-104. Con base en mis fuentes del Módulo 02 (Almacenamiento):
1. Explícame con un cuadro comparativo rápido cuándo elegir LRS, ZRS, GRS o GZRS y qué pasa con las capas Hot/Cool/Archive.
2. Luego hazme 4 preguntas de escenario real donde deba decidir entre Access Keys, SAS o RBAC de datos (Storage Blob Data Reader) y verifica mis respuestas.
```

---

<div align="center">

[⬅️ 01 · Identidad](../01-identity-and-governance/README.md) · [🏠 Inicio](../README.md) · [03 · Cómputo ➡️](../03-compute/README.md)

</div>
