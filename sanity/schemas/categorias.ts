// Temas del blog. Cada uno tiene su página en /blog/tema/<valor>.
export const CATEGORIAS = [
  {title: 'Recién nacido', value: 'recien-nacido'},
  {title: 'Lactancia y alimentación', value: 'lactancia-alimentacion'},
  {title: 'Salud infantil', value: 'salud-infantil'},
  {title: 'Primeros auxilios y seguridad', value: 'primeros-auxilios'},
  {title: 'Novedades', value: 'novedades'},
] as const

export type CategoriaValor = (typeof CATEGORIAS)[number]['value']
