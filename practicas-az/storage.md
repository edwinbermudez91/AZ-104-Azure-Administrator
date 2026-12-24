# Separar el acceso de red de los permisos de Blob

[Prácticas y requisitos](README.md) · [Repasar M7](../02-storage/temario.md#m7) · [Preguntas de examen](../02-storage/temario.md#casos-m7) · [Limpieza](README.md#limpieza)

**Día 12** · Restringir Blob Storage a una subred manteniendo constantes los permisos de datos.

**Recorrido** · `cliente 10.81.1.4` y `control 10.81.2.5` → extremo público de Blob. Cada VM utiliza su identidad administrada. La cuenta vacía empieza con acceso de red público, sin claves compartidas ni lectura anónima.

Para resolver el caso sin desplegar, ejecuta `./practicas-az/Practica.ps1 storage` o lee el esquema. Para la práctica en Azure, usa `$practica = 'storage'` en la [guía de preparación](README.md#preparar-azure) y completa la [creación del entorno](README.md#crear-una-práctica).

## Configuración y comprobación

1. En la cuenta que indica `$lab.Cuenta`, abre **Control de acceso (IAM)**. Asigna **Storage Blob Data Reader** a las identidades administradas de las VM `cliente` y `control` en el ámbito de la cuenta. Espera a que se propaguen los permisos.
2. Usa [Probar-Linux](README.md#ejecutar-comprobaciones-en-linux) y el [script de lectura](probar-blob.sh). Solicita un token mediante la identidad de cada VM y enumera contenedores sin mostrar el token. La cuenta puede estar vacía.

```powershell
$cuenta = $lab.Cuenta
if ($cuenta -notmatch '^[a-z0-9]{3,24}$') { throw 'Comprueba el nombre de la cuenta' }
$prueba = "set -- '$cuenta'" + [Environment]::NewLine + (Get-Content ./practicas-az/probar-blob.sh -Raw)
foreach ($equipo in 'cliente','control') {
    Write-Host $equipo
    Probar-Linux $equipo ($prueba.Replace([string][char]13,''))
}
```

3. Antes de continuar, confirma HTTP 200 en las dos máquinas. Si ambas fallan, verifica el rol de datos, su ámbito y el tiempo de propagación.
4. En **red-aula → Subredes → origen**, habilita `Microsoft.Storage`. En **Redes** de la cuenta selecciona acceso público desde redes seleccionadas, agrega solo `red-aula/origen`, guarda y espera la propagación. No agregues excepciones por IP. Mantén el extremo público activo.
5. Repite el mismo bloque de PowerShell y compara los dos resultados.

**Resultado esperado** · El cliente obtiene HTTP 200 y el control HTTP 403 después de comprobar que ambos funcionaban.

<details>
<summary><img src="../assets/botones/pill-desplegar.svg" height="20" align="absmiddle" alt="Desplegar" /> &nbsp;<b><b>Diagnóstico · ¿Basta un HTTP 403 para diagnosticar un fallo de RBAC?</b></b></summary>

Un 403 aislado admite varias causas. Las dos lecturas iniciales demostraron que los roles permitían la operación. Al cambiar únicamente la regla de red, la diferencia apunta a la subred de origen. El punto de conexión de servicio conserva el extremo público. Un punto privado usaría una dirección privada y requeriría comprobar DNS.

</details>

[Retirar los recursos de esta práctica](README.md#limpieza)

Microsoft Learn · [Restringir por subred](https://learn.microsoft.com/es-es/azure/virtual-network/tutorial-restrict-network-access-to-resources) · [Roles de datos](https://learn.microsoft.com/es-es/azure/storage/blobs/assign-azure-role-data-access) · [Identidad administrada](https://learn.microsoft.com/en-us/entra/identity/managed-identities-azure-resources/how-to-use-vm-token) · [Enumerar contenedores](https://learn.microsoft.com/en-us/rest/api/storageservices/list-containers2) · [Autorización REST](https://learn.microsoft.com/en-us/rest/api/storageservices/authorize-with-azure-active-directory)
