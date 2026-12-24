# Enviar cada ruta al grupo web correcto

[Prácticas y requisitos](README.md) · [Repasar M6](../04-virtual-networking/temario.md#m6) · [Preguntas de examen](../04-virtual-networking/temario.md#casos-m6) · [Limpieza](README.md#limpieza)

**Día 13** · Elegir el servidor por la ruta HTTP con Application Gateway.

**Recorrido** · Navegador → Application Gateway → un grupo para el inicio y dos para las secciones. La plantilla reserva `entrada 10.81.3.0/24` para la puerta de enlace y prepara tres páginas de prueba en la subred `destino`.

Para resolver el caso sin desplegar, ejecuta `./practicas-az/Practica.ps1 aplicacion` o lee el esquema. Para la práctica en Azure, usa `$practica = 'aplicacion'` en la [guía de preparación](README.md#preparar-azure) y completa la [creación del entorno](README.md#crear-una-práctica).

## Configuración y comprobación

1. En el mismo grupo crea **Application Gateway Standard_v2** en `red-aula/entrada`. Usa un frontend con una IP pública Standard nueva en la región principal. Conserva la IP de NAT exclusivamente para la salida. Sirve solo los nombres de prueba y elimina la puerta al terminar.
2. Crea tres grupos de back-end con una IP privada por grupo. Usa HTTP en el puerto 80 y un sondeo HTTP a `/`. Asocia el sondeo a la configuración de back-end.
3. Crea una regla con prioridad 100 y un agente de escucha HTTP básico en el puerto 80. Elige el grupo de inicio por defecto y agrega las dos rutas específicas. Conserva la ruta original al reenviar la solicitud.

| URL solicitada | Grupo y dirección | Texto esperado |
| --- | --- | --- |
| `/` | inicio · 10.81.2.4 | web-inicio |
| `/ventas/*` | ventas · 10.81.2.5 | web-ventas |
| `/ayuda/*` | ayuda · 10.81.2.6 | web-ayuda |

4. Comprueba **Estado del back-end**. Cuando los tres grupos estén sanos prueba la dirección pública de la puerta. No envíes credenciales ni información sensible por HTTP.

```powershell
$frontal = [ipaddress](Read-Host 'IP de entrada de Application Gateway')
foreach ($ruta in '/', '/ventas/', '/ayuda/') {
    $pagina = Invoke-WebRequest -Uri "http://$frontal$ruta" -TimeoutSec 15
    "$ruta → $($pagina.Content.Trim())"
}
```

5. Si una sección devuelve el nombre del servidor de inicio, revisa el patrón, la barra final y el grupo. Ante un 502, comprueba conectividad, puerto y sondeo del destino.

**Resultado esperado** · La raíz devuelve web-inicio, /ventas/ devuelve web-ventas y /ayuda/ devuelve web-ayuda.

<details>
<summary><img src="../assets/botones/pill-desplegar.svg" height="20" align="absmiddle" alt="Desplegar" /> &nbsp;<b><b>Diagnóstico · ¿Puede un sondeo HTTP de Load Balancer seleccionar el grupo según la ruta del usuario?</b></b></summary>

El sondeo evalúa la salud del destino. La decisión por ruta requiere examinar la petición web. En Application Gateway la regla selecciona el grupo y la configuración de back-end indica el protocolo y el puerto.

</details>

[Retirar los recursos de esta práctica](README.md#limpieza)

Microsoft Learn · [Enrutamiento por URL](https://learn.microsoft.com/es-es/azure/application-gateway/create-url-route-portal) · [Subred dedicada](https://learn.microsoft.com/es-es/azure/application-gateway/configuration-infrastructure) · [Sondeos de aplicación](https://learn.microsoft.com/es-es/azure/application-gateway/application-gateway-probe-overview)
