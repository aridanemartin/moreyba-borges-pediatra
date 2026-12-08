import {defineArrayMember, defineField, defineType} from 'sanity'
import {cuerpoField} from './cuerpo'

// Un taller o curso para familias, como el de primeros auxilios para bebés.
export const taller = defineType({
  name: 'taller',
  title: 'Taller',
  type: 'document',
  fields: [
    defineField({
      name: 'titulo',
      title: 'Nombre del taller',
      type: 'string',
      validation: (r) => r.required().max(90).error('Escribe el nombre (máximo 90 letras).'),
    }),
    defineField({
      name: 'slug',
      title: 'Dirección del taller',
      type: 'slug',
      description: 'Pulsa «Generate». No la cambies una vez publicado.',
      options: {source: 'titulo', maxLength: 80},
      validation: (r) => r.required().error('Pulsa «Generate» para crear la dirección.'),
    }),
    defineField({
      name: 'estado',
      title: 'Estado de las plazas',
      type: 'string',
      options: {
        layout: 'radio',
        list: [
          {title: 'Plazas abiertas', value: 'abierto'},
          {title: 'Completo', value: 'completo'},
          {title: 'Ya celebrado (se oculta de la portada)', value: 'celebrado'},
        ],
      },
      initialValue: 'abierto',
      validation: (r) => r.required(),
    }),
    defineField({
      name: 'gancho',
      title: 'Pregunta o frase de entrada',
      type: 'string',
      description: 'Por ejemplo: «¿Estás embarazada o acabas de ser madre?».',
      validation: (r) => r.max(90),
    }),
    defineField({
      name: 'resumen',
      title: 'Resumen',
      type: 'text',
      rows: 3,
      validation: (r) => r.required().max(240).error('Escribe un resumen (máximo 240 letras).'),
    }),
    defineField({
      name: 'fecha',
      title: 'Día del taller',
      type: 'date',
      validation: (r) => r.required().error('Elige el día.'),
    }),
    defineField({name: 'horario', title: 'Horario', type: 'string', description: 'Por ejemplo: «11:00 a 13:00».'}),
    defineField({name: 'precio', title: 'Precio', type: 'string', description: 'Por ejemplo: «40 € por persona».'}),
    defineField({name: 'plazas', title: 'Plazas', type: 'string', description: 'Por ejemplo: «Grupo reducido, máximo 5 familias».'}),
    defineField({name: 'lugar', title: 'Lugar', type: 'string', description: 'Por ejemplo: «FisioEGE Juan XXIII».'}),
    defineField({name: 'direccion', title: 'Dirección', type: 'string', description: 'Por ejemplo: «Av. Juan XXIII, 9 · Las Palmas de Gran Canaria».'}),
    defineField({
      name: 'incluye',
      title: 'Qué incluye',
      type: 'array',
      of: [defineArrayMember({type: 'string'})],
      description: 'Una línea por ventaja. Por ejemplo: «Picoteo y preguntas de tú a tú».',
    }),
    defineField({
      name: 'programa',
      title: 'Programa',
      type: 'array',
      of: [
        defineArrayMember({
          type: 'object',
          name: 'bloquePrograma',
          title: 'Bloque',
          fields: [
            defineField({name: 'titulo', title: 'Título', type: 'string', validation: (r) => r.required()}),
            defineField({name: 'puntos', title: 'Puntos', type: 'array', of: [defineArrayMember({type: 'string'})]}),
          ],
          preview: {select: {title: 'titulo'}},
        }),
      ],
    }),
    cuerpoField('cuerpo', 'Más información (opcional)', 'Texto libre que aparece en la página del taller.', false),
    defineField({name: 'foto', title: 'Foto o cartel', type: 'foto'}),
    defineField({
      name: 'enlaceReserva',
      title: 'Enlace para reservar (opcional)',
      type: 'url',
      description: 'Si la reserva se hace en otra web, pega su dirección. Si no, se usa el WhatsApp de contacto.',
      validation: (r) => r.uri({scheme: ['https']}),
    }),
  ],
  orderings: [{title: 'Próximos primero', name: 'fechaDesc', by: [{field: 'fecha', direction: 'desc'}]}],
  preview: {
    select: {title: 'titulo', estado: 'estado', fecha: 'fecha', media: 'foto.imagen'},
    prepare: ({title, estado, fecha, media}) => ({title, subtitle: `${fecha ?? ''} · ${estado ?? ''}`, media}),
  },
})
