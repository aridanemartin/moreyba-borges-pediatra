import {defineField, defineType} from 'sanity'

// Dónde y cómo pedir cita. Solo existe una ficha.
export const contacto = defineType({
  name: 'contacto',
  title: 'Contacto y consulta',
  type: 'document',
  fields: [
    defineField({
      name: 'whatsapp',
      title: 'WhatsApp para citas',
      type: 'string',
      description: 'Escríbelo tal como quieres que se vea. Por ejemplo: 633 09 03 03.',
      validation: (r) => r.required(),
    }),
    defineField({name: 'telefono', title: 'Teléfono (opcional)', type: 'string'}),
    defineField({
      name: 'email',
      title: 'Correo electrónico (opcional)',
      type: 'string',
      validation: (r) => r.email().error('Escribe un correo válido.'),
    }),
    defineField({name: 'centro', title: 'Centro donde pasas consulta', type: 'string', description: 'Por ejemplo: «FisioEGE Juan XXIII».'}),
    defineField({name: 'direccion', title: 'Dirección del centro', type: 'string'}),
    defineField({
      name: 'horario',
      title: 'Horario (opcional)',
      type: 'text',
      rows: 3,
      description: 'Una línea por franja. Por ejemplo: «Lunes a viernes, 8:20 a 21:20».',
    }),
    defineField({
      name: 'mapa',
      title: 'Enlace a Google Maps (opcional)',
      type: 'url',
      validation: (r) => r.uri({scheme: ['https']}),
    }),
    defineField({
      name: 'reserva',
      title: 'Página para pedir cita (opcional)',
      type: 'url',
      description:
        'Si la cita se pide en otra web (Doctoralia, la web del centro…), pega aquí la dirección. Los botones «Pedir cita» llevarán a ella; si la dejas vacía, abrirán WhatsApp.',
      validation: (r) => r.uri({scheme: ['https']}),
    }),
    defineField({
      name: 'foto',
      title: 'Foto de la página de contacto (opcional)',
      type: 'foto',
      description: 'Se ve junto al título «Hablemos». Mejor una foto cuadrada; en el móvil se recorta en horizontal.',
    }),
    defineField({
      name: 'instagram',
      title: 'Instagram',
      type: 'url',
      validation: (r) => r.uri({scheme: ['https']}),
    }),
  ],
  preview: {prepare: () => ({title: 'Contacto y consulta'})},
})
