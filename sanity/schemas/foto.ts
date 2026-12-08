import {defineField, defineType} from 'sanity'

// Una foto con su descripción. Se reutiliza en todo el panel.
export const foto = defineType({
  name: 'foto',
  title: 'Foto',
  type: 'object',
  fields: [
    defineField({
      name: 'imagen',
      title: 'Foto',
      type: 'image',
      options: {hotspot: true},
      description: 'Pulsa «Subir» y elige la foto, o arrástrala hasta este recuadro.',
      validation: (r) => r.required().error('Falta la foto. Pulsa «Subir» y elígela.'),
    }),
    defineField({
      name: 'descripcion',
      title: '¿Qué se ve en la foto?',
      type: 'string',
      description:
        'Una frase corta. Por ejemplo: «Bebé recién nacido en contacto piel con piel». La leen las personas que no pueden ver la imagen.',
      validation: (r) => r.required().max(160).error('Escribe una frase corta (máximo 160 letras).'),
    }),
  ],
  preview: {select: {title: 'descripcion', media: 'imagen'}},
})
