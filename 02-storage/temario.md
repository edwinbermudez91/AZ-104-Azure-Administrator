# Almacenamiento · Mapas del temario

[Comparación con las diapositivas](../00-getting-started/temario.md) · [Resumen del área](README.md) · [Mapas diarios](mapas.md)

[M7 · Servicios, cifrado y acceso a Storage](#m7) · [Dos preguntas](#casos-m7)

Elige una respuesta por caso antes de desplegar la solución. Los ejercicios son originales y las referencias técnicas proceden de Microsoft Learn.

## M7

### Servicios, cifrado y acceso a Storage

[Día 4](mapas.md#día-4) · [Día 5](mapas.md#día-5) · [Día 6](mapas.md#día-6) · [Abrir SVG](../assets/mapas/temario-07.svg) · [Practicar](#casos-m7)

**Práctica guiada** · [Subred y Blob](../practicas-az/storage.md)

**Una aplicación recibe fotos, pone en cola las tareas y archiva los resultados. ¿Dónde guardarías cada dato y cómo limitarías su acceso?**

**Servicio y dirección.** Una cuenta de uso general v2 admite los cuatro servicios de la tabla. En el formato estándar de Azure público, sustituye servicio en `https://cuenta.servicio.core.windows.net` por blob, file, queue o table. AzCopy permite transferir datos. Al elegir nivel de Blob, distingue Hot, Cool y Cold, con acceso en línea, de Archive, que exige rehidratación. Verifica compatibilidad con la redundancia elegida.

**Lee la SAS antes de probarla.** En una SAS de cuenta, `ss` identifica servicios y `srt` los tipos de recurso. Revisa `sp` (permisos), `st` y `se` (inicio y expiración UTC), `sip` (IP), `spr` (protocolo), `sv` (versión) y `sig` (firma). Por ejemplo, `sp=r` y `spr=https` autorizan lectura por HTTPS dentro de los demás límites. Para Blob prefiere Entra con un rol de datos o una SAS de delegación de usuario. Permitir acceso anónimo en la cuenta todavía requiere configurarlo en el contenedor.

**Rotación y cifrado.** Antes de regenerar una clave, migra sus consumidores a la otra, comprueba el acceso y reemplaza las SAS firmadas con la clave que vas a cambiar. El cifrado del servicio protege datos en reposo. En VM, el cifrado en el host también cubre cachés y discos temporales. Microsoft prevé retirar Azure Disk Encryption el 15 de septiembre de 2028 y recomienda el cifrado en el host para nuevas VM compatibles.

![Mapa mental M7 · Servicios, cifrado y acceso a Storage](../assets/mapas/temario-07.svg)

<!-- repaso:s07 -->

| Servicio | Unidad de datos | Ejemplo |
| --- | --- | --- |
| Blob | Objeto en un contenedor | Fotos e informes archivados |
| Files | Archivo en un recurso compartido | Aplicación con ruta SMB |
| Queue | Mensaje en una cola | Trabajo pendiente de procesar |
| Table | Entidad con claves de partición y fila | Catálogo de dispositivos por región |

> [!TIP]
> Antes de cambiar permisos, comprueba el servicio del extremo, la hora UTC, la IP de origen y la operación que permite la SAS.

**Microsoft Learn**

- Cuenta y datos · [Tipos de cuenta](https://learn.microsoft.com/es-es/azure/storage/common/storage-account-overview) · [Servicios de Storage](https://learn.microsoft.com/es-es/azure/storage/common/storage-introduction) · [Niveles de acceso](https://learn.microsoft.com/es-es/azure/storage/blobs/access-tiers-overview) · [AzCopy](https://learn.microsoft.com/es-es/azure/storage/common/storage-use-azcopy-v10)
- Autorización · [Tipos de SAS](https://learn.microsoft.com/es-es/azure/storage/common/storage-sas-overview) · [Campos de una SAS de cuenta](https://learn.microsoft.com/en-us/rest/api/storageservices/create-account-sas) · [Autorización con Entra](https://learn.microsoft.com/en-us/azure/storage/blobs/authorize-access-azure-active-directory) · [Roles de datos de Blob](https://learn.microsoft.com/es-es/azure/storage/blobs/assign-azure-role-data-access) · [Acceso anónimo](https://learn.microsoft.com/es-es/azure/storage/blobs/anonymous-read-access-configure)
- Claves y cifrado · [Rotación de claves](https://learn.microsoft.com/es-es/azure/storage/common/storage-account-keys-manage) · [Cifrado de Storage](https://learn.microsoft.com/es-es/azure/storage/common/storage-service-encryption) · [Cifrado de discos](https://learn.microsoft.com/es-es/azure/virtual-machines/disk-encryption-overview) · [Migración de ADE](https://learn.microsoft.com/es-es/azure/virtual-machines/disk-encryption-migrate)

### Casos M7

**Caso 1 · Procesamiento asíncrono**

Una API guarda imágenes en Blob. Varios procesos deben recoger de forma asíncrona mensajes pequeños con el identificador de cada imagen pendiente. ¿Qué servicio de la misma cuenta de uso general v2 eliges?

- **A.** Azure Files
- **B.** Queue Storage
- **C.** Table Storage
- **D.** Otro contenedor Blob

<details>
<summary><img src="../assets/botones/pill-desplegar.svg" height="20" align="absmiddle" alt="Desplegar" /> &nbsp;<b>Ver respuesta y explicación de las cuatro opciones</b></summary>

**Respuesta correcta · B**

Permite encolar un identificador y que un consumidor recupere el mensaje para trabajar.

**Por qué se descartan las demás opciones**

- **A.** Ofrece archivos compartidos sin las operaciones de recepción de mensajes de una cola.
- **C.** Almacena entidades por claves y exigiría implementar la lógica de cola.
- **D.** Almacena objetos, pero por sí solo no ofrece una cola de trabajo.

Microsoft Learn · [Servicios de Storage](https://learn.microsoft.com/es-es/azure/storage/common/storage-introduction)

</details>

**Caso 2 · Una descarga funciona y la carga falla**

Una SAS de cuenta válida para objetos Blob incluye ss=b, srt=o, sp=r y spr=https. El cliente lee por HTTPS dentro del plazo permitido. ¿Por qué no puede cargar un blob nuevo mediante Put Blob?

- **A.** El permiso solo autoriza lectura
- **B.** El protocolo excluye HTTPS
- **C.** El servicio seleccionado es Files
- **D.** La SAS solo cubre contenedores

<details>
<summary><img src="../assets/botones/pill-desplegar.svg" height="20" align="absmiddle" alt="Desplegar" /> &nbsp;<b>Ver respuesta y explicación de las cuatro opciones</b></summary>

**Respuesta correcta · A**

Para crear el blob se necesita un permiso que habilite la creación o escritura.

**Por qué se descartan las demás opciones**

- **B.** spr=https permite precisamente el protocolo que está usando.
- **C.** ss=b selecciona Blob. Files se identifica mediante f.
- **D.** srt=o corresponde al tipo objeto, al que pertenece el blob.

Microsoft Learn · [Campos de una SAS de cuenta](https://learn.microsoft.com/en-us/rest/api/storageservices/create-account-sas) · [Tipos de SAS](https://learn.microsoft.com/es-es/azure/storage/common/storage-sas-overview)

</details>

[Volver a M7](#m7) · [Todas las presentaciones](../00-getting-started/temario.md) · [Más casos](../07-practice-exams/README.md#preguntas-por-mapa)
