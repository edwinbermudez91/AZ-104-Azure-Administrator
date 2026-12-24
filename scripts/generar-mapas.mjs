// Ejecuta node scripts/generar-mapas.mjs desde cualquier directorio.
// Cada mapa tiene un tema central y cuatro ramas con dos ideas cada una.
// Las tablas y los consejos se editan en README.md, mapas.md y temario.md junto a cada
// marcador «repaso». Así se mantiene una sola versión del contenido de examen.
import { mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { controles, dibujarCaso, leerPreguntas, navegacion } from './preguntas-mapas.mjs';

const destino = new URL('../assets/mapas/', import.meta.url);
mkdirSync(destino, { recursive: true });

const mapas = `
m01 | Identidad y gobernanza
Entra ID | Usuarios y grupos | Licencias y contraseñas
Azure RBAC | Quién recibe el rol | Qué puede hacer y dónde
Gobernanza | Policy evalúa propiedades | Los bloqueos protegen recursos
Costos | Etiquetas por proyecto | Presupuestos y alertas

m02 | Almacenamiento
Datos | Blob para objetos | Files para archivos compartidos
Acceso | Red y firewall | Identidad, SAS o clave
Redundancia | LRS y ZRS en una región | GRS y GZRS en dos regiones
Protección | Versiones e instantáneas | Eliminación temporal

m03 | Cómputo
Máquinas virtuales | Tamaño, discos y red | Zonas y escalado con VMSS
Infraestructura | Bicep describe recursos | ARM gestiona el despliegue
App Service | El plan aporta capacidad | Las ranuras separan versiones
Contenedores | ACR guarda imágenes | ACI o Container Apps las ejecutan

m04 | Redes virtuales
Direcciones | VNet y subredes | DNS resuelve nombres
Conectividad | Peering entre redes | Las rutas eligen el salto
Acceso | Los NSG filtran tráfico | Private Link usa una IP privada
Operación | Load Balancer reparte conexiones | Network Watcher diagnostica

m05 | Monitorización y respaldo
Azure Monitor | Métricas y registros | Consultas con KQL
Alertas | Una regla detecta la condición | Un grupo ejecuta acciones
Azure Backup | Frecuencia y retención | Restaurar un punto anterior
Site Recovery | Replicar máquinas virtuales | Conmutar a otra región

01 | Microsoft Entra ID
Usuarios | Miembros e invitados | Propiedades de la cuenta
Grupos | Pertenencia al grupo | Licencias asignadas al grupo
Origen | ¿Quién gestiona la cuenta? | ¿Dónde cambia su contraseña?
Autoservicio | ¿La directiva incluye al usuario? | ¿Registró los métodos exigidos?

02 | Azure RBAC
¿Quién? | Usuario o grupo | Ejemplo · Soporte
¿Qué? | El rol define los permisos | Reader permite consultar
¿Dónde? | Ámbito de la asignación | Grupo de recursos Web
Herencia | La VM de Web hereda el rol | Datos queda fuera del ámbito

03 | Gobernanza y costos
Azure Policy | Evaluar la región elegida | Deny rechaza una región excluida
Bloqueos | CanNotDelete impide eliminar | ReadOnly restringe cambios
Etiquetas | Agrupar por proyecto | Identificar al responsable
Presupuestos | Definir un umbral de gasto | Avisar sin detener los recursos

04 | Acceso a Storage
Red | ¿Desde dónde llega la solicitud? | Reglas del firewall
Autorización | Rol de acceso a datos | Clave de cuenta o SAS
Firma SAS | Recursos y permisos | Inicio y vencimiento
Azure Files | Permisos del recurso compartido | Permisos del archivo

05 | Redundancia
LRS | Un centro de datos | Una región
ZRS | Varias zonas | Una región
GRS | Copia local en la primaria | Réplica en otra región
GZRS | Varias zonas en la primaria | Réplica en otra región

06 | Files y Blob
Blob Storage | Contenedores y objetos | Niveles y ciclo de vida
Azure Files | Recursos compartidos | Carpetas y archivos
Proteger blobs | Versiones ante sobrescritura | Eliminación temporal ante borrado
Proteger archivos | Instantánea del recurso | Recuperar un recurso eliminado

08 | Red virtual
VNet | Espacio de direcciones | 10.0.0.0/16
Subred web | Rango 10.0.1.0/24 | VM web · 10.0.1.4
Subred de datos | Rango 10.0.2.0/24 | VM de datos · 10.0.2.4
Comunicación | Usar las IP privadas | Revisar rutas y reglas de red

09 | Seguridad de red
Entrada | Primero el NSG de la subred | Después el de la interfaz
Salida | Primero el NSG de la interfaz | Después el de la subred
Reglas de NSG | Menor número, mayor prioridad | Primera regla que coincide
Grupos ASG | Agrupar interfaces por función | Usar el grupo en las reglas

10 | Peering
Requisitos | Rangos que no se solapen | Configurar ambos sentidos
Enlaces del caso | A se conecta con B | B se conecta con C
Alcance | El peering no es transitivo | Falta el enlace entre A y C
Conexión directa | Emparejar A con C | Comprobar rutas y permisos

11 | Rutas de usuario
Origen | Tabla asociada a la subred | Consultar rutas efectivas
Destino | IP de ejemplo · 10.2.1.8 | Buscar prefijos que coincidan
Elección | 10.2.0.0/16 es más específica | 0.0.0.0/0 cubre todo destino
Siguiente salto | ¿Adónde va el tráfico? | Verificar en Network Watcher

12 | DNS y acceso
Service Endpoint | Dirección pública del servicio | Tráfico por la red de Azure
Private Endpoint | IP privada en la subred | Private Link hacia Blob
DNS privado | Zona vinculada a la VNet | Registro que apunta a la IP
Comprobación | Consultar desde la red cliente | Verificar la dirección obtenida

13 | Load Balancer
Entrada | IP pública para Internet | IP privada para acceso interno
Regla | Protocolo y puerto frontal | Puerto de destino
Servidores | Grupo de instancias | Recibir nuevas conexiones
Sondeo | Comprobar el estado | Excluir instancias no disponibles

14 | Diagnóstico de red
Azure Bastion | Acceder por RDP o SSH | VM sin IP pública propia
Resolución DNS | Consultar el nombre | Comprobar la IP devuelta
Network Watcher | Revisar el siguiente salto | Comprobar reglas de red
Conectividad | Monitor de conexión | Seguir los cambios en el tiempo

15 | Máquina virtual
Capacidad | Tamaño de la VM | CPU y memoria
Almacenamiento | Discos del sistema y de datos | Cifrado en el host
Red | Interfaz de red | Subred y dirección IP
Traslado | Grupo o suscripción | Otra región con Resource Mover

16 | Disponibilidad
Conjunto | Dominios de error | Dominios de actualización
Zonas | Ubicaciones físicas separadas | Distribuir las instancias
Escalado | VMSS administra varias VM | Variar el número de instancias
Diseño | ¿Qué fallo debo tolerar? | ¿Cuánta demanda espero?

17 | ARM y Bicep
Definición | Parámetros de entrada | Recursos y dependencias
Compilación | Partir de un archivo Bicep | Obtener una plantilla ARM JSON
Implementación | ARM procesa la plantilla | Crea o actualiza los recursos
Descompilación | Pasar de JSON a Bicep | Revisar la conversión

18 | App Service
Plan | Capacidad de cómputo | Aplicaciones que la comparten
Escala vertical | Cambiar de tamaño | Más CPU o memoria por instancia
Escala horizontal | Variar el número de instancias | Repartir la carga
Aplicación | Dominio y certificado TLS | Red y copia de seguridad

19 | Ranuras de App Service
Antes | Producción sirve la v1 | Ensayo contiene la v2
Preparación | Probar la versión nueva | Revisar ajustes de cada ranura
Intercambio | Producción sirve la v2 | Ensayo conserva la v1
Reversión | Verificar que sigue la v1 | Repetir el intercambio

20 | Contenedores
Registro | ACR almacena imágenes | Extraer una versión para usarla
ACI | Ejecutar un grupo de contenedores | Elegir CPU y memoria
Container Apps | Escalar según eventos | Ajustar réplicas según la cola
Elección | ¿Es una tarea aislada? | ¿Debe adaptarse a la demanda?

22 | Azure Monitor
Métricas | Valores a lo largo del tiempo | ¿Cuánto se usó la CPU?
Actividad | Operaciones de administración | ¿Quién eliminó la VM?
Registros | Operaciones del servicio | Elegir categorías y destino
Análisis | Consultar en Log Analytics | Explorar las vistas de Insights

23 | Consultas KQL
Origen | Tabla AzureActivity | Eventos de actividad exportados
Filtrar | where limita las filas | Últimas 24 horas
Agrupar | summarize cuenta los eventos | Agrupar por operación o autor
Ordenar | order by organiza los resultados | Del mayor total al menor

24 | Alertas
Señal | Recurso supervisado | Métrica de CPU
Regla | Condición y umbral | Generar una alerta
Procesamiento | Ventana de mantenimiento | Suprimir acciones por horario
Acciones | Grupo de acciones | Notificar al equipo

25 | Azure Backup
Almacén | Recovery Services para VM | Almacén de Backup para blobs
Directiva | Frecuencia de las copias | Retención de los puntos
Restauración | Elegir un punto anterior al daño | Validar los datos recuperados
Seguimiento | Revisar informes | Atender alertas de errores

26 | Recuperación
Datos | Recuperar un estado anterior | Restaurar con Azure Backup
Continuidad | Reanudar el servicio | Usar Azure Site Recovery
Preparación | Replicar las VM | Preparar la región secundaria
Conmutación | Elegir el punto de recuperación | Validar el servicio en destino

s01 | Dispositivos
Directorio | Usuarios y grupos | Invitados B2B
Dispositivos | Registrado o unido | Unión híbrida con AD DS
Altas | Plantilla CSV | Revisar errores por fila
Acceso | Métodos de SSPR | Licencia y pertenencia

s02 | Gobernanza
Directorio | Roles de Entra | Usuarios y grupos
Recursos | Asignación de Azure RBAC | Ámbito e identidad
Cumplimiento | Política e iniciativa | Asignación por ámbito
Capacidad | Cuota regional y por familia | Presupuesto y consumo

s03 | Plantillas ARM
Herramientas | Portal y Cloud Shell | CLI y PowerShell
Contexto | Inquilino y suscripción | Ámbito de implementación
Plantilla | Entradas y variables | Recursos y salidas
Bicep | Módulos y referencias | Vista previa con what-if

s04 | Red y DNS
Direcciones | IP pública Standard | IP privada de la NIC
Filtros | NSG por prioridad | ASG por función
DNS público | Delegación mediante NS | Registro A o CNAME
DNS privado | Vínculo con la VNet | Registro automático

s05 | Conectar redes
Azure | Peering en ambos sentidos | VPN entre redes
Sede | VPN de sitio a sitio | Circuito ExpressRoute
Cliente | VPN de punto a sitio | Grupo de IP del cliente
Tránsito | Compartir la puerta del centro | Usar la puerta remota

s06 | Balanceo
Capa 4 | Regla TCP o UDP | Sondeo del backend
Afinidad | Cinco elementos por defecto | IP o IP y protocolo
Capa 7 | HTTP o HTTPS | Grupos por ruta o por host
Global | DNS con Traffic Manager | Proxy web con Front Door

s07 | Azure Storage
Cuenta | Tipo y redundancia | Extremo de cada servicio
Datos | Blob y Files | Queue y Table
Acceso | Firewall de la cuenta | Rol de datos o SAS
Protección | Rotación de claves | Cifrado en reposo

s08 | Escalado de VM
Tamaño | CPU y memoria | Límites de IOPS y MB/s
Acceso | SSH 22 o RDP 3389 | Bastion por HTTPS 443
Disponibilidad | Dominios de error | Zonas de la región
VMSS | Perfil por horario | Umbrales y enfriamiento

s09 | PaaS en Azure
Plan | Capacidad compartida | Nivel y características
Dominio | A o CNAME y TXT | Certificado y enlace TLS
Entrega | Probar en una ranura | Intercambio y copias
Contenedores | Grupo de ACI | Réplicas en Container Apps

s10 | Protección de datos
Origen | Windows local con MARS | VM con extensión de copia
Intermediario | Servidor MABS o DPM | Copia al almacén
Restauración | Punto anterior al daño | VM nueva o discos
Continuidad | Replicación con ASR | Prueba de conmutación

s12 | Azure Monitor
Plataforma | Métricas por recurso | Actividad y diagnóstico
Sistema invitado | Agente AMA | Regla DCR y destino
Consulta | Área de Log Analytics | Tabla y filtro de tiempo
Alerta | Señal y condición | Grupo de acciones
`;

const ramas = [
  ['#205abb', '#e5efff', -1, -1],
  ['#00776c', '#d9f6ef', 1, -1],
  ['#7040b5', '#f0e8ff', -1, 1],
  ['#aa440d', '#ffeddb', 1, 1],
];

const escapar = texto => texto.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');

// Divide por palabras y equilibra las dos líneas sin cortar nombres ni direcciones.
function lineas(texto, limite) {
  if (texto.length <= limite) return [texto];
  const cortes = [...texto.matchAll(/ /g)].map(m => m.index);
  const [i] = cortes.sort((a, b) => Math.abs(2*a - texto.length) - Math.abs(2*b - texto.length));
  return i ? [texto.slice(0, i), texto.slice(i + 1)] : [texto];
}

function rotulo(texto, x, y, color, tam, limite, peso = 500) {
  const partes = lineas(texto, limite);
  return partes.map((parte, i) => {
    const base = y + tam * (0.34 + 1.14 * (i - (partes.length - 1) / 2));
    return `<text x="${x}" y="${Math.round(base)}" font-size="${tam}" font-weight="${peso}" fill="${color}">${escapar(parte)}</text>`;
  }).join('\n');
}

function dibujarRama([nombre, uno, dos], [color, fondo, lado, fila]) {
  const x = 660 + 303 * lado;
  const y = 310 + 144 * fila;
  const u = 660 + 506 * lado;
  const inicio = x + 30 * lado;
  const fin = u - 98 * lado;
  const hojas = [uno, dos].map((idea, i) => {
    const alto = y + (i ? 86 : -86);
    const punto = alto + 34;
    return `<path d="M ${inicio} ${y} C ${inicio + 35*lado} ${y}, ${fin - 72*lado} ${punto}, ${fin} ${punto} H ${u + 108*lado}" fill="none" stroke="${color}" stroke-width="3"/>
<circle cx="${u + 108*lado}" cy="${punto}" r="4" fill="${color}"/>
${rotulo(idea, u, alto, '#162e4b', 23, 21)}`;
  });
  return `<g>
<path d="M 660 310 C ${660 + 155*lado} 310, ${x - 159*lado} ${y}, ${x} ${y}" fill="none" stroke="${color}" stroke-width="9"/>
${hojas.join('\n')}
<rect x="${x-117}" y="${y-33}" width="234" height="66" rx="33" fill="${fondo}" stroke="${color}" stroke-width="2"/>
${rotulo(nombre, x, y, color, 22, 19, 700)}
</g>`;
}

function leerRepasos() {
  const raiz = new URL('../', import.meta.url);
  const fichas = new Map();
  for (const carpeta of readdirSync(raiz).filter(n => /^0[1-5]-/.test(n))) {
    for (const archivo of ['README.md', 'mapas.md', 'temario.md']) {
      const md = readFileSync(new URL(carpeta + '/' + archivo, raiz), 'utf8');
      for (const parte of md.split('<!-- repaso:').slice(1)) {
        const id = parte.split(' -->')[0];
        const seccion = parte.split(/\n(?:<details>|Microsoft Learn · )/)[0];
        const tabla = seccion.match(/(?:^\| .*\|\n)+/m)?.[0];
        const consejo = seccion.match(/^> \[!TIP\]\n> (.+)$/m)?.[1];
        if (!tabla || !consejo || fichas.has(id)) throw Error('Revisa la ficha ' + id);
        const filas = tabla.trim().split('\n').filter((_, i) => i !== 1)
          .map(f => f.slice(1, -1).split('|').map(c => c.trim()));
        if (filas.length < 3 || filas.some(f => f.length !== 3)) throw Error('Tabla inválida en ' + id);
        fichas.set(id, { filas, consejo, casos: leerPreguntas(parte, id) });
      }
    }
  }
  return fichas;
}

function dibujarRepaso({ filas, consejo }) {
  const columnas = [62, 374, 794];
  const limites = [23, 33, 40];
  let y = 606;
  const contenido = filas.map((fila, i) => {
    const alto = fila.some((celda, j) => celda.length > limites[j]) ? 68 : 48;
    const fondo = i === 0 ? '#19395e' : i % 2 ? '#edf3fa' : '#ffffff';
    const texto = fila.map((celda, j) => {
      const color = i === 0 ? '#ffffff' : j === 0 ? '#164b92' : '#162e4b';
      return rotulo(celda, columnas[j], y + alto / 2, color, 22, limites[j], i && j ? 500 : 700);
    });
    const grupo = `<rect x="40" y="${y}" width="1240" height="${alto}" fill="${fondo}"/>`;
    y += alto;
    return grupo + '\n' + texto.join('\n');
  });
  y += 16;
  contenido.push(`<rect x="40" y="${y}" width="1240" height="94" rx="14" fill="#dcf5ef"/>
<path d="M 245 ${y+18} v58" stroke="#75bcb0" stroke-width="2"/>
<text x="66" y="${y+54}" fill="#005d56" font-size="20" font-weight="700">TIP DE EXAMEN</text>
${rotulo(consejo, 270, y+47, '#0c4746', 22, 84)}`);
  return {
    alto: y + 128,
    svg: '<g text-anchor="start">\n' + contenido.join('\n') + '\n</g>',
    descripcion: filas.map(f => f.join(' · ')).join('. ') + '. ' + consejo,
  };
}

const repasos = leerRepasos();
for (const bloque of mapas.trim().split(/\n\n/)) {
  const [[id, tema], ...ideas] = bloque.split('\n').map(l => l.split(' | '));
  if (ideas.length !== ramas.length || ideas.some(r => r.length !== 3)) throw Error(tema);
  const general = id.startsWith('m');
  const presentacion = id.startsWith('s');
  const numero = id.slice(-2);
  const titulo = presentacion ? 'TEMARIO M' + Number(numero) : general ? 'MÓDULO ' + numero : 'DÍA ' + numero;
  const archivo = (presentacion ? 'temario-' : general ? 'modulo-' : 'dia-') + numero + '.svg';
  if (!repasos.has(id)) throw Error('Falta la ficha ' + id);
  const ficha = repasos.get(id);
  const repaso = dibujarRepaso(ficha);
  const alto = Math.max(repaso.alto + 74, 1080);
  const resumen = ideas.map(([nombre, a, b]) => nombre + ' — ' + a + ' · ' + b).join('. ');
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1320" height="${alto}" viewBox="0 0 1320 ${alto}" role="group" lang="es" aria-labelledby="titulo" aria-describedby="resumen">
<title id="titulo">AZ-104 · ${titulo} · ${escapar(tema)}</title>
<desc id="resumen">${escapar(resumen + '. ' + repaso.descripcion)}</desc>
<rect width="1320" height="${alto}" rx="24" fill="#fbfcff"/>
<g font-family="Arial, Helvetica, sans-serif" text-anchor="middle">
${controles}
<g id="mapa">
${ideas.map((idea, i) => dibujarRama(idea, ramas[i])).join('\n')}
<circle cx="660" cy="310" r="129" fill="#132d50" stroke="#fbfcff" stroke-width="7"/>
<text x="660" y="247" font-size="16" font-weight="700" letter-spacing="2" fill="#94dfff">AZ-104</text>
<path d="M 632 263 H 688" stroke="#6295bb" stroke-width="2"/>
${rotulo(tema, 660, 311, '#ffffff', tema.length > 13 ? 25 : 29, 13, 700)}
<text x="660" y="385" font-size="16" letter-spacing="2" font-weight="700" fill="#94dfff">${titulo}</text>
${repaso.svg}
</g>
${ficha.casos.map(caso => dibujarCaso(caso, alto, titulo)).join('\n')}
${navegacion(alto)}
</g>
</svg>\n`;
  writeFileSync(new URL(archivo, destino), svg);
}
