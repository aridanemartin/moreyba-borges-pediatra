import {defineArrayMember, defineField, defineType} from 'sanity'
import {cuerpoField} from './cuerpo'

// Quién es Moreyba: textos de la portada y de «Sobre mí». Solo existe una ficha.
export const perfil = defineType({
  name: 'perfil',
  title: 'Sobre mí y portada',
  type: 'document',
  groups: [
    {name: 'portada', title: 'Portada', default: true},
    {name: 'sobreMi', title: 'Sobre mí'},
  ],
  fields: [
    defineField({name: 'nombre', title: 'Nombre', type: 'string', group: 'portada', validation: (r) => r.required()}),
    defineField({
      name: 'profesion',
      title: 'Profesión',
      type: 'string',
      group: 'portada',
      description: 'Por ejemplo: «Pediatra neonatóloga».',
      validation: (r) => r.required(),
    }),
    defineField({
      name: 'titular',
      title: 'Frase principal de la portada',
      type: 'string',
      group: 'portada',
      validation: (r) => r.required().max(80),
    }),
    defineField({
      name: 'intro',
      title: 'Presentación corta',
      type: 'text',
      rows: 4,
      group: 'portada',
      description: 'El párrafo que se lee debajo de la frase principal.',
      validation: (r) => r.required().max(360),
    }),
    defineField({name: 'foto', title: 'Foto de perfil', type: 'foto', group: 'portada'}),
    defineField({
      name: 'datoCifra',
      title: 'Dato destacado: cifra (opcional)',
      type: 'string',
      group: 'portada',
      description: 'Se ve sobre la foto. Por ejemplo: «+10 años».',
    }),
    defineField({
      name: 'datoTexto',
      title: 'Dato destacado: texto (opcional)',
      type: 'string',
      group: 'portada',
      description: 'Por ejemplo: «acompañando a familias».',
    }),
    defineField({
      name: 'temas',
      title: 'Temas de los que hablo',
      type: 'array',
      of: [defineArrayMember({type: 'string'})],
      group: 'portada',
      description: 'Uno por línea. Por ejemplo: «Lactancia».',
    }),
    defineField({
      name: 'credenciales',
      title: 'Formación y experiencia',
      type: 'array',
      of: [defineArrayMember({type: 'string'})],
      group: 'sobreMi',
      description: 'Una línea por dato. Por ejemplo: «Instructora de reanimación neonatal (SeNeo)».',
    }),
    cuerpoField('bio', 'Texto de «Sobre mí»', 'Tu historia, contada con tus palabras.'),
  ],
  preview: {select: {title: 'nombre', subtitle: 'profesion', media: 'foto.imagen'}},
})
