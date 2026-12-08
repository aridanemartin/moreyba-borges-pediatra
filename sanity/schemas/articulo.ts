import {defineField, defineType} from 'sanity'
import {CATEGORIAS} from './categorias'
import {cuerpoField} from './cuerpo'

// Una entrada del blog: un consejo (lo que antes era un carrusel de Instagram) o una novedad.
export const articulo = defineType({
  name: 'articulo',
  title: 'Artículo del blog',
  type: 'document',
  fields: [
    defineField({
      name: 'titulo',
      title: 'Título',
      type: 'string',
      description: 'Como quieres que lo lean las familias. Por ejemplo: «¿Fiebre? Que no cunda el pánico».',
      validation: (r) => r.required().max(90).error('Escribe un título (máximo 90 letras).'),
    }),
    defineField({
      name: 'slug',
      title: 'Dirección del artículo',
      type: 'slug',
      description: 'Pulsa «Generate» para crearla a partir del título. No la cambies una vez publicado.',
      options: {source: 'titulo', maxLength: 80},
      validation: (r) => r.required().error('Pulsa «Generate» para crear la dirección.'),
    }),
    defineField({
      name: 'categoria',
      title: 'Tema',
      type: 'string',
      options: {list: [...CATEGORIAS], layout: 'radio'},
      initialValue: 'salud-infantil',
      validation: (r) => r.required().error('Elige un tema.'),
    }),
    defineField({
      name: 'fecha',
      title: 'Fecha de publicación',
      type: 'date',
      initialValue: () => new Date().toISOString().slice(0, 10),
      validation: (r) => r.required().error('Elige una fecha.'),
    }),
    defineField({
      name: 'resumen',
      title: 'Resumen',
      type: 'text',
      rows: 3,
      description: 'Dos frases que se ven en la tarjeta del blog y al compartir el enlace.',
      validation: (r) => r.required().max(220).error('Escribe un resumen (máximo 220 letras).'),
    }),
    defineField({
      name: 'portada',
      title: 'Imagen de portada',
      type: 'foto',
      description: 'La imagen que encabeza el artículo. Puede ser la primera diapositiva del carrusel.',
    }),
    cuerpoField(
      'cuerpo',
      'Contenido',
      'El texto del artículo. Usa «Título» para cada apartado y «Destacado» para la idea que quieres que recuerden.',
    ),
    defineField({
      name: 'enlaceInstagram',
      title: 'Publicación original en Instagram (opcional)',
      type: 'url',
      description: 'Si el artículo nació de una publicación de Instagram, pega aquí su dirección.',
      validation: (r) => r.uri({scheme: ['https']}).error('La dirección debe empezar por https://'),
    }),
    defineField({
      name: 'destacado',
      title: '¿Mostrar en la portada?',
      type: 'boolean',
      description: 'Los artículos destacados salen primero en la página de inicio.',
      initialValue: false,
    }),
  ],
  orderings: [{title: 'Más recientes primero', name: 'fechaDesc', by: [{field: 'fecha', direction: 'desc'}]}],
  preview: {
    select: {title: 'titulo', categoria: 'categoria', fecha: 'fecha', media: 'portada.imagen'},
    prepare: ({title, categoria, fecha, media}) => ({
      title,
      subtitle: `${CATEGORIAS.find((c) => c.value === categoria)?.title ?? ''} · ${fecha ?? ''}`,
      media,
    }),
  },
})
