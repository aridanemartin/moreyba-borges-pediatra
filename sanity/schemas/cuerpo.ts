import {defineArrayMember, defineField} from 'sanity'

// Texto enriquecido común: párrafos, títulos, listas, citas, enlaces y fotos intercaladas.
export const cuerpoField = (name: string, title: string, description: string, required = true) =>
  defineField({
    name,
    title,
    type: 'array',
    description,
    of: [
      defineArrayMember({
        type: 'block',
        styles: [
          {title: 'Normal', value: 'normal'},
          {title: 'Título', value: 'h2'},
          {title: 'Subtítulo', value: 'h3'},
          {title: 'Destacado', value: 'blockquote'},
        ],
        lists: [
          {title: 'Lista con puntos', value: 'bullet'},
          {title: 'Lista numerada', value: 'number'},
        ],
        marks: {
          decorators: [
            {title: 'Negrita', value: 'strong'},
            {title: 'Cursiva', value: 'em'},
          ],
          annotations: [
            defineArrayMember({
              name: 'link',
              type: 'object',
              title: 'Enlace',
              fields: [
                defineField({
                  name: 'href',
                  type: 'url',
                  title: 'Dirección',
                  description: 'Una web (https://…), un correo (mailto:…), un teléfono (tel:…) o una página de esta web (/blog).',
                  validation: (r) =>
                    r
                      .uri({scheme: ['http', 'https', 'mailto', 'tel'], allowRelative: true})
                      .error('Debe empezar por https://, mailto:, tel: o /'),
                }),
              ],
            }),
          ],
        },
      }),
      defineArrayMember({type: 'foto', title: 'Foto'}),
    ],
    validation: (r) => (required ? r.min(1).error('Escribe el contenido.') : r),
  })
