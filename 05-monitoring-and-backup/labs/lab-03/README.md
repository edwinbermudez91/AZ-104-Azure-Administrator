# Lab 03 — Azure Backup con Recovery Services Vault

> 🧭 **Navegación:** [🏠 Inicio](../../../README.md) · [📘 Módulo 05](../../README.md) · [⬅️ Lab 02](../lab-02/README.md) · [Proyecto Integrador ➡️](../../../06-capstone-project/README.md)

**Objetivo** · Proteger un recurso compartido de Azure Files en un almacén de Recovery Services, comprobar la directiva y distinguir la retención de copias de la eliminación temporal. [Repasar M10](../../temario.md#m10)

**Duración estimada** · 30–40 minutos para la configuración. La retención puede prolongar la limpieza. La capacidad, las instantáneas y la protección pueden generar cargos.

---

## Paso 1 · Crear Resource Group, Recovery Services Vault y Storage Account
```bash
RG="rg-az104-m05-lab03"
LOCATION="eastus"
VAULT="rsv-az104-lab03"
SA="az104bkp$(openssl rand -hex 5)"

az group create -n "$RG" -l "$LOCATION"
az backup vault create -g "$RG" -n "$VAULT" -l "$LOCATION"
az storage account create -g "$RG" -n "$SA" -l "$LOCATION" --sku Standard_LRS
az storage share-rm create -g "$RG" --storage-account "$SA" --name "datos-criticos" --quota 5
```

## Paso 2 · Configurar la Redundancia del Vault (`LocallyRedundant` para laboratorio)
*(Debe configurarse **antes** de registrar el primer elemento protegido).*

```bash
az backup vault backup-properties set \
  --resource-group "$RG" \
  --name "$VAULT" \
  --backup-storage-redundancy LocallyRedundant

az backup vault backup-properties show -g "$RG" -n "$VAULT" --query "properties.storageModelType" -o tsv
```

## Paso 3 · Elegir una directiva de Azure Files

Comprueba el tipo de carga antes de elegir una directiva. El nombre `DefaultPolicy` por sí solo no indica que sea válida para Azure Files.

```bash
az backup policy list --resource-group "$RG" --vault-name "$VAULT" \
  --backup-management-type AzureStorage --workload-type AzureFileShare \
  --query "[].name" -o tsv
```

Si la lista está vacía, crea en el almacén una [directiva para Azure Files](https://learn.microsoft.com/es-es/azure/backup/backup-afs) y vuelve a listar. Revisa la frecuencia y el tiempo de retención. Usa el nombre exacto de la directiva elegida.

```bash
read -r -p "Nombre de la directiva de Azure Files: " POLICY
az backup protection enable-for-azurefileshare \
  --resource-group "$RG" \
  --vault-name "$VAULT" \
  --storage-account "$SA" \
  --azure-file-share "datos-criticos" \
  --policy-name "$POLICY"

az backup item list -g "$RG" -v "$VAULT" -o table
```

**Resultado esperado** · El recurso `datos-criticos` figura como protegido con la directiva elegida. Para una prueba de recuperación, comprueba que exista un punto de recuperación después de una copia completada.

Microsoft Learn · [Directivas de Azure Backup](https://learn.microsoft.com/en-us/cli/azure/backup/policy?view=azure-cli-latest) · [Proteger Azure Files con CLI](https://learn.microsoft.com/en-us/azure/backup/backup-afs-cli)

## Paso 4 · Limpieza del laboratorio

1. Confirma en el portal la suscripción, el grupo y el almacén de esta práctica. En **Elementos de copia de seguridad → Azure Storage (Azure Files)**, selecciona únicamente `datos-criticos` de la cuenta del laboratorio.
2. Detén la protección. Si todavía necesitas restaurar algo, conserva los datos y pospón la limpieza. Cuando puedas descartar las copias de prueba, elige eliminarlas y revisa los avisos de retención.
3. Comprueba los trabajos y elementos retenidos. Cuando ya no queden recursos compartidos protegidos en la cuenta, anula su registro en **Infraestructura de copia de seguridad → Cuentas de almacenamiento**. Si el almacén muestra dependencias o elementos en eliminación temporal que impiden borrarlo, revisa la fecha de vencimiento y vuelve al finalizar el plazo.
4. Elimina el almacén cuando el portal lo permita. Revisa los recursos restantes antes de eliminar el grupo exclusivo de la práctica. Comprueba que la eliminación terminó.

Microsoft Learn · [Administrar copias de Azure Files](https://learn.microsoft.com/en-us/azure/backup/manage-afs-backup) · [Eliminación de almacenes](https://learn.microsoft.com/es-es/azure/backup/backup-azure-delete-vault)

## Autoevaluación

**¿Qué sucede si se elimina el recurso compartido en lugar de la copia?**

La [protección contra eliminación accidental de Azure Files](https://learn.microsoft.com/en-us/azure/backup/soft-delete-azure-file-share) se configura en la cuenta de almacenamiento. Si el recurso sigue dentro del período de eliminación temporal, recupéralo antes de restaurar un punto. La [eliminación temporal del almacén](https://learn.microsoft.com/es-es/azure/backup/backup-azure-security-feature-cloud) protege las copias eliminadas de cargas compatibles. Su valor predeterminado es de 14 días y la retención mejorada admite de 14 a 180 días.
