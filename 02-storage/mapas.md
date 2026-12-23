# Almacenamiento en mapas

[Plan de 28 días](../00-getting-started/mapas-mentales.md) · [Mapa del módulo 02](../assets/mapas/modulo-02.svg) · [Volver al módulo](README.md)

**¿Cómo llego al dato, dónde están las copias y cómo lo recupero?**

Intenta resolver el caso con un dibujo antes de abrir el modelo. Después, corrige una relación y prueba la variante.

## Día 4

### Acceso a Azure Storage

**Diagrama de flujo**

Traza el camino desde una aplicación hasta un blob. Dibuja una pregunta sobre la red y otra sobre los permisos.

**Resuelve el caso**

Una aplicación usa el punto de conexión público y tiene una SAS de lectura válida. El firewall de la cuenta excluye su red. ¿Puede descargar el blob?

<details>
<summary>Ver el mapa mental y comprobar mi respuesta</summary>

![Mapa mental de Acceso a Azure Storage](../assets/mapas/dia-04.svg)

[Abrir el mapa del día 4 a tamaño completo](../assets/mapas/dia-04.svg)

**El firewall bloquea la descarga.** La firma de acceso compartido (SAS) delimita recursos, permisos y vigencia. La solicitud también debe cumplir las reglas de red. Las dos preguntas son una guía de comprobación.

<details>
<summary>Ver también el diagrama del caso</summary>

```mermaid
flowchart TD
    A["Solicitud al punto público"] --> B{"¿Red permitida?"}
    B -->|No| X["Acceso denegado"]
    B -->|Sí| C{"¿Lectura autorizada?"}
    C -->|No| X
    C -->|Sí| D["Lectura permitida por ambos controles"]
```

</details>

</details>

**Prueba una variante**

Al lado de permisos, compara identidad, clave de cuenta y SAS. Une la directiva de acceso almacenada con una SAS de servicio. Para Azure Files con SMB, separa permisos del recurso compartido y permisos del archivo.

Microsoft Learn · [Firewall](https://learn.microsoft.com/es-es/azure/storage/common/storage-network-security) · [Tipos de SAS](https://learn.microsoft.com/es-es/azure/storage/common/storage-sas-overview) · [Identidad en Azure Files](https://learn.microsoft.com/es-es/azure/storage/files/storage-files-active-directory-overview)

## Día 5

### Cuenta y redundancia

**Árbol de dos decisiones**

Separa primero las copias locales de las distribuidas entre zonas. Divide cada rama según tenga o no una segunda región. Completa las cuatro siglas.

**Resuelve el caso**

¿Qué opción distribuye las copias entre zonas de la región principal y además replica en otra región, sin pedir lectura secundaria?

<details>
<summary>Ver el mapa mental y comprobar mi respuesta</summary>

![Mapa mental de Cuenta y redundancia](../assets/mapas/dia-05.svg)

[Abrir el mapa del día 5 a tamaño completo](../assets/mapas/dia-05.svg)

**GZRS.** La Z recuerda las zonas de la región principal y la G recuerda la copia geográfica asíncrona. En servicios compatibles, el prefijo RA añade lectura en la región secundaria.

<details>
<summary>Ver también el diagrama del caso</summary>

```mermaid
flowchart TD
    A["Región principal"] --> L["Un centro de datos"]
    A --> Z["Varias zonas"]
    L -->|Solo primaria| B["LRS"]
    L -->|Con secundaria| C["GRS"]
    Z -->|Solo primaria| D["ZRS"]
    Z -->|Con secundaria| E["GZRS"]
```

</details>

</details>

**Prueba una variante**

Dibuja aparte dos cuentas y una flecha de replicación de blobs en bloques. Anota dónde revisarías cifrado y compatibilidad de la cuenta. Elige Storage Explorer para explorar datos o AzCopy para planificar una transferencia por comandos.

Microsoft Learn · [Redundancia](https://learn.microsoft.com/es-es/azure/storage/common/storage-redundancy) · [Replicación de objetos](https://learn.microsoft.com/es-es/azure/storage/blobs/object-replication-overview) · [Servicios de Storage](https://learn.microsoft.com/es-es/azure/storage/common/storage-introduction) · [Cifrado](https://learn.microsoft.com/es-es/azure/storage/common/storage-service-encryption) · [AzCopy](https://learn.microsoft.com/es-es/azure/storage/common/storage-use-azcopy-v10) · [Storage Explorer](https://learn.microsoft.com/es-es/azure/storage/storage-explorer/vs-azure-tools-storage-manage-with-storage-explorer)

## Día 6

### Azure Files y Blob Storage

**Mapa comparativo**

Dibuja dos ramas a partir de una cuenta de almacenamiento. En cada rama escribe qué se guarda, qué podría perderse y cómo recuperarlo.

**Resuelve el caso**

Se sobrescribió un blob y se eliminó un recurso compartido completo. ¿Qué característica buscarías en cada caso?

<details>
<summary>Ver el mapa mental y comprobar mi respuesta</summary>

![Mapa mental de Azure Files y Blob Storage](../assets/mapas/dia-06.svg)

[Abrir el mapa del día 6 a tamaño completo](../assets/mapas/dia-06.svg)

**Busca una versión anterior del blob y la opción de recuperar el recurso compartido eliminado.** Para este caso, las protecciones debían estar habilitadas y los datos aún disponibles. La eliminación temporal de un recurso compartido no recupera por sí sola un archivo borrado dentro de él.

<details>
<summary>Ver también el diagrama del caso</summary>

```mermaid
flowchart TD
    A["Cuenta de almacenamiento"] --> B["Blob · contenedor y objetos"]
    A --> F["Files · recurso compartido y archivos"]
    B --> V["Sobrescritura · versiones"]
    B --> S["Borrado · eliminación temporal de blobs o contenedores"]
    F --> I["Estado anterior · instantánea"]
    F --> T["Borrado del recurso compartido · eliminación temporal"]
```

</details>

</details>

**Prueba una variante**

Añade a Blob una línea de tiempo con niveles de acceso y una regla de ciclo de vida. Indica por separado qué protege al blob y qué protege al contenedor.

Microsoft Learn · [Protección de blobs](https://learn.microsoft.com/es-es/azure/storage/blobs/data-protection-overview) · [Ciclo de vida](https://learn.microsoft.com/es-es/azure/storage/blobs/lifecycle-management-overview) · [Recursos compartidos eliminados](https://learn.microsoft.com/es-es/azure/storage/files/storage-files-prevent-file-share-deletion) · [Instantáneas](https://learn.microsoft.com/es-es/azure/storage/files/storage-snapshots-files)
