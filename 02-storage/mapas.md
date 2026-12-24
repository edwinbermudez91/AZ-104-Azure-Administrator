# Almacenamiento en mapas

[Plan de 28 días](../00-getting-started/mapas-mentales.md) · [Mapa del módulo 02](../assets/mapas/modulo-02.svg) · [Volver al módulo](README.md)

**¿Cómo llego al dato, dónde están las copias y cómo lo recupero?**

Cada día incluye un caso guiado y dos preguntas originales de práctica. Intenta responder antes de abrir las soluciones. También puedes practicar con las [preguntas de síntesis del módulo](README.md#preguntas-az-104-del-módulo-02).

**Ir a las preguntas** · [Día 4](#preguntas-az-104-del-día-4) · [Día 5](#preguntas-az-104-del-día-5) · [Día 6](#preguntas-az-104-del-día-6)

## Día 4

**Repaso con las diapositivas** · [M7 · Servicios, cifrado y acceso a Storage](temario.md#m7)

### Acceso a Azure Storage

[Resolver las dos preguntas de examen](#preguntas-az-104-del-día-4)

**Diagrama de flujo**

Traza el camino desde una aplicación hasta un blob. Dibuja una pregunta sobre la red y otra sobre los permisos.

**Resuelve el caso**

Una aplicación usa el punto de conexión público y tiene una SAS de lectura válida. El firewall de la cuenta excluye su red. ¿Puede descargar el blob?

<details>
<summary><img src="../assets/botones/pill-desplegar.svg" height="20" align="absmiddle" alt="Desplegar" /> &nbsp;<b>Ver el mapa mental y comprobar mi respuesta</b></summary>

![Mapa mental de Acceso a Azure Storage](../assets/mapas/dia-04.svg)

[Abrir el mapa del día 4 a tamaño completo](../assets/mapas/dia-04.svg)

**El firewall bloquea la descarga.** La firma de acceso compartido (SAS) delimita recursos, permisos y vigencia. La solicitud también debe cumplir las reglas de red. Las dos preguntas son una guía de comprobación.

<!-- repaso:04 -->
#### Cómo se relacionan los componentes

El **firewall** limita el origen de las solicitudes al punto público. La **autorización** decide qué puede hacer el cliente con los datos. Por ejemplo, para navegar por el portal y leer blobs con Entra ID se necesita acceso de administración para navegar y un rol de datos como Storage Blob Data Reader. En Files mediante SMB revisa tanto los permisos del recurso compartido como las listas de acceso a carpetas y archivos.

| Método | Cómo se autoriza | Cuándo distinguirlo |
| --- | --- | --- |
| Entra ID y RBAC | Identidad con un rol de datos | Acceso habitual con permisos por ámbito |
| SAS de delegación | Clave de delegación con Entra ID | Acceso temporal sin dar la clave de cuenta |
| SAS de servicio | Clave de cuenta para un servicio | Admite directiva de acceso almacenada |
| SAS de cuenta | Firma con clave de cuenta | Puede abarcar varios servicios |

> [!TIP]
> Si necesitas cambiar la vigencia de varias SAS mediante una directiva almacenada, elige SAS de servicio y vincúlalas a esa directiva.

<details>
<summary><img src="../assets/botones/pill-desplegar.svg" height="20" align="absmiddle" alt="Desplegar" /> &nbsp;<b>Ver también el diagrama del caso</b></summary>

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

Microsoft Learn · [Firewall](https://learn.microsoft.com/es-es/azure/storage/common/storage-network-security) · [Tipos de SAS](https://learn.microsoft.com/es-es/azure/storage/common/storage-sas-overview) · [Identidad en Azure Files](https://learn.microsoft.com/es-es/azure/storage/files/storage-files-active-directory-overview) · [Roles para leer blobs](https://learn.microsoft.com/es-es/azure/storage/blobs/assign-azure-role-data-access)

#### Preguntas AZ-104 del día 4

Elige una sola opción en cada caso antes de desplegar la respuesta.

**Caso 1 · Enlaces para proveedores**

Cuatro proveedores recibirán enlaces SAS para leer blobs del mismo contenedor. El administrador debe poder acortar la vigencia de los cuatro desde una sola directiva almacenada, sin rotar claves. ¿Qué debe emitir el administrador?

- **A.** Cuatro SAS de cuenta
- **B.** Cuatro SAS de servicio vinculadas a la misma directiva
- **C.** Cuatro SAS de delegación de usuario
- **D.** Cuatro SAS de servicio independientes

<details>
<summary><img src="../assets/botones/pill-desplegar.svg" height="20" align="absmiddle" alt="Desplegar" /> &nbsp;<b>Ver respuesta y explicación de las cuatro opciones</b></summary>

**Respuesta correcta · B**

Los enlaces comparten las restricciones de la directiva. Modificar su vencimiento afecta a las SAS asociadas.

**Por qué se descartan las demás opciones**

- **A.** Las SAS de cuenta no se pueden vincular a una directiva de acceso almacenada.
- **C.** Su firma se basa en una clave de delegación y no admiten esa directiva almacenada.
- **D.** Los límites quedan en cada token y falta la referencia común solicitada.

Microsoft Learn · [Tipos de SAS](https://learn.microsoft.com/es-es/azure/storage/common/storage-sas-overview)

</details>

**Caso 2 · Cambio de red de una aplicación**

Una aplicación accede al punto público de Blob con una SAS válida. Funciona desde la oficina, pero falla desde otra sede con IP pública de salida fija. La cuenta admite redes seleccionadas y solo la oficina está autorizada. ¿Qué cambio mínimo permite el acceso desde la sede?

- **A.** Ampliar la vigencia de la SAS
- **B.** Agregar permiso de escritura a la SAS
- **C.** Habilitar todas las redes públicas
- **D.** Autorizar la IP pública de salida de la nueva sede

<details>
<summary><img src="../assets/botones/pill-desplegar.svg" height="20" align="absmiddle" alt="Desplegar" /> &nbsp;<b>Ver respuesta y explicación de las cuatro opciones</b></summary>

**Respuesta correcta · D**

Añade el origen que falta en el firewall sin ampliar los permisos de la SAS.

**Por qué se descartan las demás opciones**

- **A.** El token funciona desde la oficina y sigue vigente. El plazo no explica la diferencia.
- **B.** La solicitud es de lectura. Dar más permisos no autoriza el origen de red.
- **C.** Abriría el punto a más orígenes de los necesarios.

Microsoft Learn · [Reglas de red de Storage](https://learn.microsoft.com/es-es/azure/storage/common/storage-network-security) · [Tipos de SAS](https://learn.microsoft.com/es-es/azure/storage/common/storage-sas-overview)

</details>

## Día 5

**Repaso con las diapositivas** · [M7 · Servicios, cifrado y acceso a Storage](temario.md#m7)

### Cuenta y redundancia

[Resolver las dos preguntas de examen](#preguntas-az-104-del-día-5)

**Árbol de dos decisiones**

Separa primero las copias locales de las distribuidas entre zonas. Divide cada rama según tenga o no una segunda región. Completa las cuatro siglas.

**Resuelve el caso**

¿Qué opción distribuye las copias entre zonas de la región principal y además replica en otra región, sin pedir lectura secundaria?

<details>
<summary><img src="../assets/botones/pill-desplegar.svg" height="20" align="absmiddle" alt="Desplegar" /> &nbsp;<b>Ver el mapa mental y comprobar mi respuesta</b></summary>

![Mapa mental de Cuenta y redundancia](../assets/mapas/dia-05.svg)

[Abrir el mapa del día 5 a tamaño completo](../assets/mapas/dia-05.svg)

**GZRS.** La Z recuerda las zonas de la región principal y la G recuerda la copia geográfica asíncrona. En servicios compatibles, el prefijo RA añade lectura en la región secundaria.

<!-- repaso:05 -->
#### Cómo se relacionan los componentes

La **redundancia** determina dónde conserva Azure las copias de una cuenta. La región primaria acepta escrituras. La replicación a otra región es asíncrona, así que una conmutación puede perder escrituras recientes. La **replicación de objetos** es otra función que copia blobs en bloques entre cuentas según reglas.

| Opción | Región primaria | Región secundaria |
| --- | --- | --- |
| LRS | Copias en un centro de datos | Sin réplica regional |
| ZRS | Copias síncronas entre zonas | Sin réplica regional |
| GRS | Copias locales como LRS | Réplica asíncrona con LRS |
| GZRS | Copias entre zonas como ZRS | Réplica asíncrona con LRS |
| RA-GRS y RA-GZRS | Igual que GRS o GZRS | Lectura antes de la conmutación |

> [!TIP]
> Si piden tolerar la pérdida de una zona y leer en la secundaria sin conmutar, busca RA-GZRS y comprueba que el servicio lo admita.

<details>
<summary><img src="../assets/botones/pill-desplegar.svg" height="20" align="absmiddle" alt="Desplegar" /> &nbsp;<b>Ver también el diagrama del caso</b></summary>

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

#### Preguntas AZ-104 del día 5

Elige una sola opción en cada caso antes de desplegar la respuesta.

**Caso 1 · Lecturas durante una interrupción**

Una aplicación de Blob requiere copias entre zonas de la región primaria y lectura desde la secundaria antes de una conmutación. La región admite las cuatro opciones. ¿Qué redundancia seleccionas?

- **A.** ZRS
- **B.** RA-GRS
- **C.** RA-GZRS
- **D.** GZRS

<details>
<summary><img src="../assets/botones/pill-desplegar.svg" height="20" align="absmiddle" alt="Desplegar" /> &nbsp;<b>Ver respuesta y explicación de las cuatro opciones</b></summary>

**Respuesta correcta · C**

Combina distribución zonal en la primaria y acceso de lectura al punto secundario.

**Por qué se descartan las demás opciones**

- **A.** Distribuye copias entre zonas de la primaria, pero carece de región secundaria.
- **B.** Permite lectura secundaria, aunque la primaria usa redundancia local.
- **D.** Replica a otra región, pero no habilita lectura directa previa a la conmutación.

Microsoft Learn · [Redundancia de Storage](https://learn.microsoft.com/es-es/azure/storage/common/storage-redundancy)

</details>

**Caso 2 · Última escritura pendiente**

Una cuenta de almacenamiento RA-GRS confirma una escritura a las 10:05. A las 10:06 falla la región primaria y el último instante de sincronización indicado es 10:02. ¿Qué debe asumir el equipo antes de iniciar una conmutación no planeada?

- **A.** La escritura podría faltar en la secundaria
- **B.** La escritura llegó porque el cliente recibió confirmación
- **C.** La escritura llegó porque el prefijo RA garantiza sincronía
- **D.** La escritura se perdió con certeza

<details>
<summary><img src="../assets/botones/pill-desplegar.svg" height="20" align="absmiddle" alt="Desplegar" /> &nbsp;<b>Ver respuesta y explicación de las cuatro opciones</b></summary>

**Respuesta correcta · A**

La réplica regional es asíncrona. El instante indicado no garantiza los cambios posteriores a las 10:02.

**Por qué se descartan las demás opciones**

- **B.** Esa confirmación corresponde a la primaria. La secundaria puede ir retrasada.
- **C.** RA habilita lectura secundaria. No cambia la replicación a síncrona.
- **D.** El instante de sincronización marca lo garantizado. Una escritura posterior podría haberse replicado ya.

Microsoft Learn · [Redundancia de Storage](https://learn.microsoft.com/es-es/azure/storage/common/storage-redundancy) · [Hora de última sincronización](https://learn.microsoft.com/es-es/azure/storage/common/last-sync-time-get)

</details>

## Día 6

**Repaso con las diapositivas** · [M7 · Servicios, cifrado y acceso a Storage](temario.md#m7)

### Azure Files y Blob Storage

[Resolver las dos preguntas de examen](#preguntas-az-104-del-día-6)

**Mapa comparativo**

Dibuja dos ramas a partir de una cuenta de almacenamiento. En cada rama escribe qué se guarda, qué podría perderse y cómo recuperarlo.

**Resuelve el caso**

Se sobrescribió un blob y se eliminó un recurso compartido completo. ¿Qué característica buscarías en cada caso?

<details>
<summary><img src="../assets/botones/pill-desplegar.svg" height="20" align="absmiddle" alt="Desplegar" /> &nbsp;<b>Ver el mapa mental y comprobar mi respuesta</b></summary>

![Mapa mental de Azure Files y Blob Storage](../assets/mapas/dia-06.svg)

[Abrir el mapa del día 6 a tamaño completo](../assets/mapas/dia-06.svg)

**Busca una versión anterior del blob y la opción de recuperar el recurso compartido eliminado.** Para este caso, las protecciones debían estar habilitadas y los datos aún disponibles. La eliminación temporal de un recurso compartido no recupera por sí sola un archivo borrado dentro de él.

<!-- repaso:06 -->
#### Cómo se relacionan los componentes

En Blob, el **nivel de acceso** determina disponibilidad y costos. El **ciclo de vida** puede cambiar el nivel según la antigüedad. Para blobs en bloques de cuentas estándar de uso general v2, los plazos de la tabla indican cuándo puede haber cargos por eliminación anticipada. En Files, una instantánea permite recuperar archivos de un recurso compartido existente.

| Nivel de Blob | Acceso al contenido | Principal consideración de costo |
| --- | --- | --- |
| Hot | En línea y frecuente | Sin periodo mínimo de este tipo |
| Cool | En línea y ocasional | 30 días para evitar el cargo anticipado |
| Cold | En línea y poco frecuente | 90 días para evitar el cargo anticipado |
| Archive | Requiere rehidratación | 180 días para evitar el cargo anticipado |

> [!TIP]
> Si exigen lectura inmediata, descarta Archive. Para archivar, comprueba también la redundancia de la cuenta. Son compatibles LRS, GRS y RA-GRS.

<details>
<summary><img src="../assets/botones/pill-desplegar.svg" height="20" align="absmiddle" alt="Desplegar" /> &nbsp;<b>Ver también el diagrama del caso</b></summary>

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

Microsoft Learn · [Protección de blobs](https://learn.microsoft.com/es-es/azure/storage/blobs/data-protection-overview) · [Ciclo de vida](https://learn.microsoft.com/es-es/azure/storage/blobs/lifecycle-management-overview) · [Recursos compartidos eliminados](https://learn.microsoft.com/es-es/azure/storage/files/storage-files-prevent-file-share-deletion) · [Instantáneas](https://learn.microsoft.com/es-es/azure/storage/files/storage-snapshots-files) · [Niveles y requisitos de Blob](https://learn.microsoft.com/es-es/azure/storage/blobs/access-tiers-overview)

#### Preguntas AZ-104 del día 6

Elige una sola opción en cada caso antes de desplegar la respuesta.

**Caso 1 · Histórico de consulta inmediata**

En una cuenta estándar de uso general v2 se conservarán blobs en bloques durante 120 días. Rara vez se leen, pero deben estar disponibles en línea. Entre los niveles que cumplen el plazo sin cargos por eliminación anticipada, se busca el de menor costo de almacenamiento por GB. ¿Cuál eliges?

- **A.** Archive
- **B.** Hot
- **C.** Cool
- **D.** Cold

<details>
<summary><img src="../assets/botones/pill-desplegar.svg" height="20" align="absmiddle" alt="Desplegar" /> &nbsp;<b>Ver respuesta y explicación de las cuatro opciones</b></summary>

**Respuesta correcta · D**

Está en línea y 120 días superan los 90 del nivel. El criterio es el costo por capacidad almacenada.

**Por qué se descartan las demás opciones**

- **A.** Exige rehidratación y la eliminación a los 120 días queda por debajo de 180.
- **B.** Permite acceso inmediato, pero tiene un costo por GB almacenado mayor que Cold.
- **C.** Cumple el plazo y la disponibilidad, aunque Cold reduce más el costo de capacidad.

Microsoft Learn · [Niveles de Blob](https://learn.microsoft.com/es-es/azure/storage/blobs/access-tiers-overview)

</details>

**Caso 2 · Archivo eliminado de un recurso compartido**

Se borró un archivo de Azure Files. El recurso compartido sigue disponible y existe una instantánea de ayer con el archivo. Debes recuperar solo ese archivo y conservar los demás cambios. ¿Qué haces?

- **A.** Recuperar el recurso compartido mediante eliminación temporal
- **B.** Copiar el archivo desde la instantánea al recurso actual
- **C.** Revertir todos los archivos del recurso a la copia de ayer
- **D.** Recuperar un contenedor de Blob eliminado

<details>
<summary><img src="../assets/botones/pill-desplegar.svg" height="20" align="absmiddle" alt="Desplegar" /> &nbsp;<b>Ver respuesta y explicación de las cuatro opciones</b></summary>

**Respuesta correcta · B**

La instantánea conserva el contenido anterior y permite seleccionar el archivo concreto.

**Por qué se descartan las demás opciones**

- **A.** Esa protección actúa al eliminar el recurso compartido completo, que sigue activo.
- **C.** Sustituiría también los cambios posteriores en otros archivos.
- **D.** El objeto perdido pertenece a Azure Files, que usa recursos compartidos.

Microsoft Learn · [Instantáneas de Azure Files](https://learn.microsoft.com/es-es/azure/storage/files/storage-snapshots-files) · [Recuperar recursos compartidos](https://learn.microsoft.com/es-es/azure/storage/files/storage-files-prevent-file-share-deletion) · [Eliminación temporal de contenedores](https://learn.microsoft.com/es-es/azure/storage/blobs/soft-delete-container-overview)

</details>
