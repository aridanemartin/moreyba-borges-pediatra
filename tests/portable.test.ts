import { describe, expect, it } from 'vitest';
import { agruparCuerpo, anclaDe, bloqueAHtml, hrefSeguro, minutosDeLectura, partirBio, portadaDeBienvenida } from '../src/lib/portable';
import type { Bloque, BloqueTexto } from '../src/lib/types';

const block = (text: string, extra: Partial<BloqueTexto> = {}): BloqueTexto => ({
  _type: 'block',
  style: 'normal',
  children: [{ text, marks: [] }],
  ...extra,
});

describe('bloqueAHtml', () => {
  it('escapa el HTML del texto', () => {
    expect(bloqueAHtml(block('<script>alert(1)</script>'))).toBe('&lt;script&gt;alert(1)&lt;/script&gt;');
  });

  it('aplica negrita, cursiva y enlaces', () => {
    const html = bloqueAHtml({
      _type: 'block',
      markDefs: [{ _key: 'l1', _type: 'link', href: 'https://example.com' }],
      children: [
        { text: 'Hola ', marks: ['strong'] },
        { text: 'mundo', marks: ['l1'] },
      ],
    });
    expect(html).toBe('<strong>Hola </strong><a href="https://example.com" target="_blank" rel="noopener noreferrer">mundo</a>');
  });

  it('ignora enlaces con esquemas peligrosos', () => {
    const html = bloqueAHtml({
      _type: 'block',
      markDefs: [{ _key: 'l1', _type: 'link', href: 'javascript:alert(1)' }],
      children: [{ text: 'clic', marks: ['l1'] }],
    });
    expect(html).toBe('clic');
  });

  it('admite rutas internas, teléfonos y correos, pero no rutas de otro dominio', () => {
    expect(hrefSeguro('/contacto')).toBe('/contacto');
    expect(hrefSeguro('//evil.example')).toBeUndefined();
    expect(hrefSeguro('tel:633090303')).toBe('tel:633090303');
  });

  it('las rutas internas no abren pestaña nueva', () => {
    const html = bloqueAHtml({
      _type: 'block',
      markDefs: [{ _key: 'l1', _type: 'link', href: '/contacto' }],
      children: [{ text: 'contacto', marks: ['l1'] }],
    });
    expect(html).toBe('<a href="/contacto">contacto</a>');
  });
});

describe('agruparCuerpo', () => {
  it('junta los elementos de una lista y pone ancla a los títulos', () => {
    const cuerpo: Bloque[] = [
      block('¿Cómo lo baño?', { style: 'h2' }),
      block('uno', { listItem: 'bullet' }),
      block('dos', { listItem: 'bullet' }),
      block('Fin'),
    ];
    const grupos = agruparCuerpo(cuerpo);
    expect(grupos).toHaveLength(3);
    expect(grupos[0]).toMatchObject({ tipo: 'texto', etiqueta: 'h2', id: 'como-lo-bano' });
    expect(grupos[1]).toMatchObject({ tipo: 'lista', ordenada: false, items: ['uno', 'dos'] });
  });

  it('descarta fotos sin imagen', () => {
    expect(agruparCuerpo([{ _type: 'foto', url: '', alt: '' }])).toEqual([]);
  });
});

describe('utilidades', () => {
  it('genera anclas sin tildes ni signos', () => {
    expect(anclaDe('¿Cuándo hablamos de fiebre?')).toBe('cuando-hablamos-de-fiebre');
  });

  it('calcula al menos un minuto de lectura', () => {
    expect(minutosDeLectura([block('hola')])).toBe(1);
    expect(minutosDeLectura([block(Array(600).fill('palabra').join(' '))])).toBe(3);
  });
});

const textos = (bloques: Bloque[]) => bloques.map((b) => (b._type === 'block' ? b.children?.[0]?.text : 'foto'));

describe('portadaDeBienvenida', () => {
  it('toma el primer título y el primer párrafo', () => {
    const bloques = [block('Uno'), block('Bienvenidos', { style: 'h2' }), block('Dos'), block('Cita', { style: 'blockquote' })];
    expect(portadaDeBienvenida(bloques)).toEqual({ titulo: 'Bienvenidos', parrafo: 'Uno' });
  });

  it('escapa el HTML y no confunde listas con párrafos', () => {
    const bloques = [block('<b>', { style: 'h2' }), block('Punto', { listItem: 'bullet' })];
    expect(portadaDeBienvenida(bloques)).toEqual({ titulo: '&lt;b&gt;', parrafo: undefined });
  });

  it('sin bienvenida no devuelve nada', () => {
    expect(portadaDeBienvenida([])).toEqual({ titulo: undefined, parrafo: undefined });
  });
});

describe('partirBio', () => {
  it('parte por el primer título y sube las citas a la historia', () => {
    const { historia, formacion } = partirBio([
      block('Uno'),
      block('Investigación', { style: 'h2' }),
      block('Dos'),
      block('Cita', { style: 'blockquote' }),
    ]);
    expect(textos(historia)).toEqual(['Uno', 'Cita']);
    expect(textos(formacion)).toEqual(['Investigación', 'Dos']);
  });

  it('sin títulos, todo es historia', () => {
    expect(textos(partirBio([block('Uno'), block('Dos')]).historia)).toEqual(['Uno', 'Dos']);
  });
});
