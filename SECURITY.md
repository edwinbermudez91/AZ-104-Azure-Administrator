# 🔒 Política de Seguridad y Control de Costos

Este repositorio contiene **material educativo independiente** para preparar la certificación **AZ-104 (Microsoft Azure Administrator)**.

## Buenas prácticas al ejecutar los laboratorios

- Usa únicamente una **suscripción de pruebas** (Azure Free Account / crédito educativo) y configura una **alerta de presupuesto**.
- Nunca subas `subscriptionId` reales, contraseñas, claves de almacenamiento, tokens SAS ni archivos `.env` / claves SSH.
- Ejecuta `az group delete -n "<RG>" --yes --no-wait` al terminar cada laboratorio.

## Reportar una vulnerabilidad

Si detectas credenciales expuestas, un error de seguridad en un comando o plantilla, por favor:

1. **No publiques detalles sensibles** en un Issue abierto.
2. Repórtalo mediante [GitHub Security Advisories](https://github.com/edwinbermudez91/AZ-104-Azure-Administrator/security/advisories/new) (o contacto privado con `@edwinbermudez91`).
