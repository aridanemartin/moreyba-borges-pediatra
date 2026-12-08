import { CATEGORIAS } from '../../sanity/schemas/categorias';

export const site = {
  name: 'Moreyba Borges',
  role: 'Pediatra',
  description:
    'Dra. Moreyba Borges, pediatra neonatóloga en Las Palmas de Gran Canaria. Consejos claros y basados en la evidencia sobre el recién nacido, la lactancia, la salud infantil y los primeros auxilios.',
  instagram: 'https://www.instagram.com/moreybaborgespediatra/',
  locale: 'es_ES',
};

export const developer = { name: 'Aridane Martín', url: 'https://www.aridanemartin.dev' };

export const categorias = CATEGORIAS;

export const nombreCategoria = (valor?: string) => CATEGORIAS.find((c) => c.value === valor)?.title ?? 'Blog';

export const nav = [
  { href: '/', label: 'Inicio' },
  { href: '/sobre-mi', label: 'Sobre mí' },
  { href: '/blog', label: 'Blog' },
  { href: '/talleres', label: 'Talleres' },
  { href: '/contacto', label: 'Contacto' },
];
