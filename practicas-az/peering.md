# Emparejamiento entre regiones

[Prácticas y requisitos](README.md) · [Repasar M5](../04-virtual-networking/temario.md#m5) · [Preguntas de examen](../04-virtual-networking/temario.md#casos-m5) · [Limpieza](README.md#limpieza)

**Día 10** · Unir redes en dos regiones sin solapar sus direcciones.

**Recorrido** · `red-aula 10.81.0.0/16` ↔ `red-remota 10.82.0.0/16`. El equipo `cliente 10.81.1.4` está en la primera región y `web-b 10.82.1.5` en la segunda. La plantilla deja las redes separadas.

Para resolver el caso sin desplegar, ejecuta `./practicas-az/Practica.ps1 peering` o lee el esquema. Para la práctica en Azure, usa `$practica = 'peering'` en la [guía de preparación](README.md#preparar-azure) y completa la [creación del entorno](README.md#crear-una-práctica).

## Configuración y comprobación

1. Desde [Probar-Linux](README.md#ejecutar-comprobaciones-en-linux), ejecuta `Probar-Linux cliente 'curl -fsS --max-time 6 http://10.82.1.5/'`. Anota el resultado antes de establecer la ruta.
2. En **red-aula → Emparejamientos → Agregar**, selecciona `red-remota`. Nombra los sentidos `aula-remota` y `remota-aula`. Habilita acceso entre redes en ambos sentidos. Deja sin activar el tránsito de puerta de enlace. No hay puerta de enlace en este escenario.
3. Consulta los dos lados y vuelve a solicitar la página.

```powershell
foreach ($red in 'red-aula','red-remota') {
    Get-AzVirtualNetworkPeering -ResourceGroupName $grupo -VirtualNetworkName $red |
        Select-Object Name, PeeringState
}
Probar-Linux cliente 'curl -fsS --max-time 6 http://10.82.1.5/'
```

4. Consulta las rutas efectivas de `nic-cliente`. Localiza el prefijo remoto `10.82.0.0/16` con próximo salto de emparejamiento. Ejecuta las comprobaciones desde el cliente de la red principal, que tiene salida para devolver resultados del agente.

**Resultado esperado** · Ambos lados indican Connected y el cliente obtiene la página web-b.

<details>
<summary><img src="../assets/botones/pill-desplegar.svg" height="20" align="absmiddle" alt="Desplegar" /> &nbsp;<b><b>Diagnóstico · Si los dos lados muestran Connected, ¿qué puede impedir HTTP?</b></b></summary>

El estado confirma el emparejamiento. Una ruta más específica, un filtro de red o un servicio detenido pueden impedir la respuesta. Una tercera red emparejada con la primera tampoco alcanza la segunda automáticamente.

</details>

[Retirar los recursos de esta práctica](README.md#limpieza)

Microsoft Learn · [Peering global](https://learn.microsoft.com/es-es/azure/virtual-network/virtual-network-peering-overview) · [Conectar dos redes](https://learn.microsoft.com/es-es/azure/virtual-network/tutorial-connect-virtual-networks) · [Consultar vínculos](https://learn.microsoft.com/en-us/powershell/module/az.network/get-azvirtualnetworkpeering)
