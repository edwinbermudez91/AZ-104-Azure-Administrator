# Distribuir tráfico TCP entre dos VM

[Prácticas y requisitos](README.md) · [Repasar M6](../04-virtual-networking/temario.md#m6) · [Preguntas de examen](../04-virtual-networking/temario.md#casos-m6) · [Limpieza](README.md#limpieza)

**Día 13** · Repartir conexiones TCP entre dos servidores privados de un conjunto de disponibilidad.

**Recorrido** · `cliente 10.81.1.4` → `10.81.2.20:80` → `web-a 10.81.2.5` o `web-b 10.81.2.6`. La plantilla sitúa los servidores en `conjunto-web`. El cliente queda fuera del grupo de servidores.

Para resolver el caso sin desplegar, ejecuta `./practicas-az/Practica.ps1 balanceador` o lee el esquema. Para la práctica en Azure, usa `$practica = 'balanceador'` en la [guía de preparación](README.md#preparar-azure) y completa la [creación del entorno](README.md#crear-una-práctica).

## Configuración y comprobación

1. Prueba ambas direcciones privadas desde [Probar-Linux](README.md#ejecutar-comprobaciones-en-linux) antes de configurar el balanceador. Cada servidor debe devolver su nombre.
2. En el grupo del ejercicio crea un **Load Balancer Standard interno** en la región principal. Elige `red-aula/destino` y configura la IP privada estática `10.81.2.20`.
3. Agrega las interfaces `nic-web-a` y `nic-web-b` al grupo de back-end. Crea un sondeo HTTP en el puerto 80 con ruta `/`. Crea una regla TCP de 80 a 80 que use ese sondeo y deja la persistencia de sesión en Ninguna.
4. Espera a que ambos servidores estén sanos. Ejecuta peticiones independientes y cuenta las respuestas. Después detén solo el servicio web de una VM, espera a que falle el sondeo y repite.

```powershell
$serie = 'for i in $(seq 1 12); do curl -fsS --max-time 4 http://10.81.2.20/; done | sort | uniq -c'
Probar-Linux cliente $serie
Probar-Linux web-a 'systemctl stop aula-web'
# Espera a que el estado del sondeo de web-a pase a incorrecto.
Probar-Linux cliente $serie
Probar-Linux web-a 'systemctl start aula-web'
```

5. Verifica la recuperación del sondeo. Si ambos destinos fallan, comprueba el puerto, la ruta y que el NSG permita los sondeos de la etiqueta de servicio `AzureLoadBalancer`.

**Resultado esperado** · Tras detener un servidor, las conexiones nuevas llegan al que queda sano.

<details>
<summary><img src="../assets/botones/pill-desplegar.svg" height="20" align="absmiddle" alt="Desplegar" /> &nbsp;<b><b>Diagnóstico · ¿Por qué doce peticiones no tienen que producir seis respuestas de cada servidor?</b></b></summary>

El algoritmo predeterminado distribuye flujos a partir de cinco valores de la conexión. No garantiza una alternancia exacta. El sondeo determina quién recibe conexiones nuevas. El conjunto de disponibilidad distribuye las VM entre dominios de error y actualización.

</details>

[Retirar los recursos de esta práctica](README.md#limpieza)

Microsoft Learn · [Balanceador interno](https://learn.microsoft.com/es-es/azure/load-balancer/quickstart-load-balancer-standard-internal-portal) · [Sondeos](https://learn.microsoft.com/es-es/azure/load-balancer/load-balancer-custom-probe-overview) · [Disponibilidad](https://learn.microsoft.com/es-es/azure/virtual-machines/availability-set-overview) · [Persistencia de sesión](https://learn.microsoft.com/es-es/azure/load-balancer/distribution-mode-concepts)
