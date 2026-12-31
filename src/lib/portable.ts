import type { Bloque, BloqueFoto, BloqueTexto } from './types';

const ESCAPES: Record<string, string> = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };

export const escapar = (texto: string) => texto.replace(/[&<>"']/g, (c) => ESCAPES[c]);

/** Solo se enlazan direcciones web, correos, teléfonos y rutas internas de la propia web. */
export const hrefSeguro = (href?: string) =>
  href && (/^(https?:|mailto:|tel:)/i.test(href) || /^\/(?!\/)/.test(href)) ? href : undefined;

/** Etiqueta HTML que corresponde al estilo elegido en el editor. */
export const etiquetaDeBloque = (estilo?: string): 'p' | 'h2' | 'h3' | 'blockquote' =>
  estilo === 'h2' || estilo === 'h3' || estilo === 'blockquote' ? estilo : 'p';

/**
 * Convierte un bloque de texto de Sanity (Portable Text) a HTML seguro.
 * Se admiten negrita, cursiva y enlaces; el resto de marcas se ignoran.
 */
export function bloqueAHtml(bloque: BloqueTexto): string {
  const defs = new Map((bloque.markDefs ?? []).map((def) => [def._key, def]));
  return (bloque.children ?? [])
    .map((span) => {
      let html = escapar(span.text ?? '');
      const marcas = span.marks ?? [];
      if (marcas.includes('strong')) html = `<strong>${html}</strong>`;
      if (marcas.includes('em')) html = `<em>${html}</em>`;
      for (const marca of marcas) {
        const def = defs.get(marca);
        const href = def?._type === 'link' ? hrefSeguro(def.href) : undefined;
        if (!href) continue;
        const externo = /^https?:/i.test(href);
        html = `<a href="${escapar(href)}"${externo ? ' target="_blank" rel="noopener noreferrer"' : ''}>${html}</a>`;
      }
      return html;
    })
    .join('');
}

export type GrupoCuerpo =
  | { tipo: 'texto'; etiqueta: 'p' | 'h2' | 'h3' | 'blockquote'; html: string; id?: string }
  | { tipo: 'lista'; ordenada: boolean; items: string[] }
  | { tipo: 'foto'; bloque: BloqueFoto };

/** Texto plano de un bloque (para índices y tiempos de lectura). */
export const textoDeBloque = (bloque: Bloque) =>
  bloque._type === 'block' ? (bloque.children ?? []).map((s) => s.text ?? '').join('') : '';

/** Identificador de ancla a partir de un título: «¿Cómo lo baño?» → «como-lo-bano». */
export const anclaDe = (texto: string) =>
  texto
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');

/**
 * Agrupa los bloques del editor para poder pintarlos: los elementos de una
 * misma lista seguida se juntan en un único grupo y cada título lleva su ancla.
 */
export function agruparCuerpo(cuerpo: Bloque[]): GrupoCuerpo[] {
  const grupos: GrupoCuerpo[] = [];

  for (const bloque of cuerpo) {
    if (bloque._type === 'foto') {
      if (bloque.url) grupos.push({ tipo: 'foto', bloque });
      continue;
    }

    const html = bloqueAHtml(bloque);
    if (bloque.listItem) {
      const ordenada = bloque.listItem === 'number';
      const anterior = grupos.at(-1);
      if (anterior?.tipo === 'lista' && anterior.ordenada === ordenada) anterior.items.push(html);
      else grupos.push({ tipo: 'lista', ordenada, items: [html] });
    } else {
      const etiqueta = etiquetaDeBloque(bloque.style);
      grupos.push({ tipo: 'texto', etiqueta, html, id: etiqueta === 'h2' ? anclaDe(textoDeBloque(bloque)) : undefined });
    }
  }

  return grupos;
}

/** Minutos de lectura aproximados (200 palabras por minuto, mínimo 1). */
export function minutosDeLectura(cuerpo: Bloque[]): number {
  const palabras = cuerpo.map(textoDeBloque).join(' ').split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(palabras / 200));
}

const esBloque = (bloque: Bloque, estilo: string) => bloque._type === 'block' && !bloque.listItem && (bloque.style ?? 'normal') === estilo;

/**
 * Lo que la portada toma de la bienvenida: su primer título (será el h1) y su
 * primer párrafo, ya en HTML seguro. Si falta alguno, la portada usa el titular.
 */
export function portadaDeBienvenida(bloques: Bloque[]): { titulo?: string; parrafo?: string } {
  const buscar = (estilo: string) => bloques.find((b): b is BloqueTexto => esBloque(b, estilo));
  const titulo = buscar('h2') ?? buscar('h3');
  const parrafo = buscar('normal');
  return { titulo: titulo && bloqueAHtml(titulo), parrafo: parrafo && bloqueAHtml(parrafo) };
}

/**
 * Parte el texto de «Sobre mí» por el primer título: lo de antes es «Mi historia»
 * (con las frases destacadas de todo el texto) y lo de después va con la formación.
 */
export function partirBio(bloques: Bloque[]): { historia: Bloque[]; formacion: Bloque[] } {
  const corte = bloques.findIndex((b) => esBloque(b, 'h2'));
  if (corte < 0) return { historia: bloques, formacion: [] };
  const despues = bloques.slice(corte);
  const esCita = (b: Bloque) => esBloque(b, 'blockquote');
  return { historia: [...bloques.slice(0, corte), ...despues.filter(esCita)], formacion: despues.filter((b) => !esCita(b)) };
}
