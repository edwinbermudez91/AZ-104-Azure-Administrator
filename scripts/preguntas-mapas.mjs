// Las preguntas se mantienen en las fichas Markdown. Valida antes de generar
// el SVG para no publicar una solución que omita una de las alternativas.
export function leerPreguntas(parte, id) {
  const bloques = [...parte.matchAll(/^\*\*Caso (\d+) · (.+?)\*\*\n\n(.+?)\n\n([\s\S]*?)\n\n<details>\n<summary>(?:<img [^>]+>\s*&nbsp;<b>)?Ver respuesta[^\n]*\n\n([\s\S]*?)\n<\/details>/gm)];
  if (bloques.length !== 2) throw Error('Se esperan dos casos en ' + id);
  return bloques.map(([, numero, titulo, pregunta, opciones, respuesta], i) => {
    const filas = texto => [...texto.matchAll(/^- \*\*([A-D])\.\*\* (.+)$/gm)]
      .map(([, letra, valor]) => [letra, valor.replaceAll('`', '')]);
    const alternativas = filas(opciones);
    const incorrectas = filas(respuesta);
    const [, clave, razon] = respuesta.match(/^\*\*Respuesta correcta · ([A-D])\*\*\n\n(.+)/) || [];
    const fuentes = [...respuesta.matchAll(/\[([^\]]+)\]\((https:\/\/learn\.microsoft\.com\/[^)]+)\)/g)];
    const letras = lista => lista.map(([letra]) => letra).join('');
    if (Number(numero) !== i + 1 || !razon || letras(alternativas) !== 'ABCD' ||
        letras(incorrectas) !== 'ABCD'.replace(clave, '') || !fuentes.length) {
      throw Error('Revisa las opciones, justificaciones y fuentes de ' + id + ', caso ' + numero);
    }
    return { numero, titulo, pregunta, alternativas, clave, razon, incorrectas, fuentes };
  });
}

const xml = s => s.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');

// Las anclas cambian la vista sin scripts ni recursos externos.
export const controles = `<style>
  .vista:target ~ #mapa,
  #respuesta-1:target ~ .caso-1 .abrir,
  #respuesta-2:target ~ .caso-2 .abrir {display:none}
  #caso-1:target ~ .caso-1, #respuesta-1:target ~ .caso-1,
  #caso-2:target ~ .caso-2, #respuesta-2:target ~ .caso-2,
  #respuesta-1:target ~ .solucion-1, #respuesta-2:target ~ .solucion-2 {display:inline}
  a:hover rect, a:focus rect {stroke:#17827a;stroke-width:4}
  a:hover text, a:focus text {text-decoration:underline}
</style>
<g id="caso-1" class="vista"/><g id="respuesta-1" class="vista"/>
<g id="caso-2" class="vista"/><g id="respuesta-2" class="vista"/>`;

function boton(destino, nombre, x, y, ancho, fondo = '#164b92') {
  return `<a href="#${destino}"><rect x="${x}" y="${y}" width="${ancho}" height="54" rx="12" fill="${fondo}"/>
<text x="${x + ancho/2}" y="${y+35}" font-size="22" text-anchor="middle" fill="white" font-weight="700">${xml(nombre)}</text></a>`;
}

export function navegacion(alto) {
  return `<g text-anchor="start">
<text x="44" y="${alto-43}" font-size="22" font-weight="700" fill="#19395e">Práctica AZ-104 · Elige una opción por caso</text>
${boton('mapa', 'Mapa mental', 655, alto-78, 215, '#19395e')}
${boton('caso-1', 'Caso 1', 888, alto-78, 187)}
${boton('caso-2', 'Caso 2', 1093, alto-78, 187)}
</g>`;
}

function parrafo(texto, x, y, limite, tam, color) {
  const lineas = [''];
  for (const palabra of texto.split(' ')) {
    const linea = lineas.at(-1);
    if (linea && linea.length + 1 + palabra.length > limite) lineas.push(palabra);
    else lineas[lineas.length-1] = (linea + ' ' + palabra).trim();
  }
  const paso = tam + 6;
  return {
    alto: lineas.length * paso,
    svg: lineas.map((l, i) => `<text x="${x}" y="${y + tam + i*paso}" font-size="${tam}" fill="${color}">${xml(l)}</text>`).join('\n'),
  };
}

export function dibujarCaso(caso, alto, unidad) {
  const { numero, titulo, pregunta, alternativas, clave, razon, incorrectas, fuentes } = caso;
  const enunciado = parrafo(pregunta, 52, 119, 88, 25, '#162e4b');
  let y = 139 + enunciado.alto;
  function fila([letra, texto], explicacion = false) {
    const acierto = explicacion && letra === clave;
    const color = acierto ? '#006455' : '#19395e';
    const fondo = acierto ? '#dcf5ef' : explicacion ? '#f0f3f9' : '#e9f1fc';
    const cuerpo = parrafo(texto, 117, y+8, explicacion ? 96 : 89, explicacion ? 21 : 23, color);
    const svg = `<rect x="44" y="${y}" width="1232" height="${cuerpo.alto+18}" rx="10" fill="${fondo}"/>
<text x="68" y="${y+31}" font-size="22" font-weight="700" fill="${color}">${letra}.</text>
${cuerpo.svg}`;
    y += cuerpo.alto + 26;
    return svg;
  }
  const opciones = alternativas.map(op => fila(op)).join('\n');
  const botonY = y + 9;
  y += 80;
  const motivos = [[clave, razon], ...incorrectas].map(op => fila(op, true)).join('\n');
  if (y > alto-154) throw Error('El caso excede el espacio disponible: ' + titulo);
  const enlaces = fuentes.map(([, nombre, url], i) =>
    `<a href="${xml(url)}" target="_blank" rel="noopener"><title>${xml(nombre)}</title><text x="${251+i*140}" y="${alto-117}" fill="#164b92" font-size="20" text-decoration="underline">Fuente ${i+1}</text></a>`).join('\n');
  return `<g class="caso-${numero}" display="none" text-anchor="start">
<text x="52" y="49" font-size="21" fill="#006455" font-weight="700">AZ-104 · ${xml(unidad)} · CASO ${numero} DE 2</text>
<text x="52" y="96" font-size="33" fill="#132d50" font-weight="700">${xml(titulo)}</text>
${enunciado.svg}
${opciones}
<g class="abrir">${boton('respuesta-'+numero, 'Ver respuesta y explicaciones', 44, botonY, 395, '#006455')}</g>
</g>
<g class="solucion-${numero}" display="none" text-anchor="start">
<text x="53" y="${botonY+35}" font-size="24" font-weight="700" fill="#006455">Respuesta correcta · ${clave}</text>
${boton('caso-'+numero, 'Ocultar respuesta', 1016, botonY, 260, '#006455')}
${motivos}
<text x="53" y="${alto-117}" font-size="20" font-weight="700" fill="#19395e">Microsoft Learn</text>
${enlaces}
</g>`;
}
