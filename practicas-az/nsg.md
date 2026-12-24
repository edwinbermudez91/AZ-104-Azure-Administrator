# ¿Qué regla decide una conexión?

[Prácticas y requisitos](README.md) · [Repasar M4](../04-virtual-networking/temario.md#m4) · [Preguntas de examen](../04-virtual-networking/temario.md#casos-m4) · [Limpieza](README.md#limpieza)

**Día 9** · Permitir HTTP desde clientes a la aplicación y denegar el resto del tráfico TCP al puerto 80.

**Recorrido** · `cliente 10.81.1.4` → TCP 80 → `nsg-destino` → `web-a 10.81.2.5`. El grupo de seguridad ya está asociado a la subred de destino.

Para resolver el caso sin desplegar, ejecuta `./practicas-az/Practica.ps1 nsg` o lee el esquema. Para la práctica en Azure, usa `$practica = 'nsg'` en la [guía de preparación](README.md#preparar-azure) y completa la [creación del entorno](README.md#crear-una-práctica).

## Configuración y comprobación

1. Usa la [función de comprobación](README.md#ejecutar-comprobaciones-en-linux) y ejecuta `Probar-Linux cliente 'curl -fsS --max-time 6 http://10.81.2.5/'`. Antes de definir reglas personalizadas se espera la respuesta `web-a` por el flujo predeterminado dentro de la red.
2. En `nsg-destino` crea primero la regla de denegación y prueba con una conexión nueva. Después agrega la excepción y repite la consulta.

| Prioridad | Origen | Puerto de origen | Destino | Protocolo y puerto | Acción |
| --- | --- | --- | --- | --- | --- |
| 210 | Cualquiera | * | 10.81.2.5 | TCP 80 | Denegar |
| 110 | 10.81.1.0/24 | * | 10.81.2.5 | TCP 80 | Permitir |

3. En **Network Watcher → Comprobación de flujo IP**, selecciona `web-a`, dirección entrante, TCP, IP local `10.81.2.5` y puerto 80. Prueba con IP remota `10.81.1.4` y puerto 51000. Cambia solo la IP remota a `10.81.2.8`. Anota el nombre de cada regla. Esta prueba evalúa la política de red, aunque no exista otro servidor con esa IP.
4. Si la prueba indica que la conexión está permitida y HTTP sigue fallando, comprueba `Probar-Linux web-a 'systemctl is-active aula-web'`.

**Resultado esperado** · El flujo permitido coincide con la prioridad 110. El resto coincide con 210.

<details>
<summary><img src="../assets/botones/pill-desplegar.svg" height="20" align="absmiddle" alt="Desplegar" /> &nbsp;<b><b>Diagnóstico · ¿Por qué puede continuar una sesión que acabas de bloquear?</b></b></summary>

Los NSG conservan el estado de las conexiones. Repite con un flujo nuevo. La regla 110 se evalúa antes que la 210 y solo admite la subred de clientes. La dirección 10.81.2.8 queda fuera de ese prefijo.

</details>

[Retirar los recursos de esta práctica](README.md#limpieza)

Microsoft Learn · [Procesamiento de reglas](https://learn.microsoft.com/es-es/azure/virtual-network/network-security-group-how-it-works) · [Comprobación de flujo IP](https://learn.microsoft.com/es-es/azure/network-watcher/ip-flow-verify-overview)
