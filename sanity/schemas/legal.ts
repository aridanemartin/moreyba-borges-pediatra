import {defineField, defineType} from 'sanity'

// Datos que exige la ley (LSSI art. 10 y RGPD) para el aviso legal y la privacidad.
// Solo existe una ficha. Mientras falte alguno, la web sigue sin indexarse.
export const legal = defineType({
  name: 'legal',
  title: 'Datos legales',
  type: 'document',
  fields: [
    defineField({name: 'titular', title: 'Nombre completo de la titular', type: 'string'}),
    defineField({name: 'nif', title: 'NIF', type: 'string'}),
    defineField({name: 'domicilio', title: 'Domicilio a efectos de notificaciones', type: 'string'}),
    defineField({
      name: 'email',
      title: 'Correo de contacto para la ley de protección de datos',
      type: 'string',
      validation: (r) => r.email(),
    }),
    defineField({
      name: 'colegio',
      title: 'Colegio profesional',
      type: 'string',
      initialValue: 'Ilustre Colegio Oficial de Médicos de Las Palmas',
    }),
    defineField({name: 'colegiado', title: 'Número de colegiada', type: 'string'}),
    defineField({
      name: 'titulacion',
      title: 'Titulación',
      type: 'string',
      description: 'Por ejemplo: «Licenciada en Medicina. Médica especialista en Pediatría y sus áreas específicas».',
    }),
  ],
  preview: {prepare: () => ({title: 'Datos legales'})},
})
