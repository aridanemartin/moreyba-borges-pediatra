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
      description: 'Solo se ve si el mensaje de bienvenida está vacío.',
      validation: (r) => r.required().max(80),
    }),
    defineField({
      name: 'intro',
      title: 'Presentación corta',
      type: 'text',
      rows: 4,
      group: 'portada',
      description: 'Resume quién eres en buscadores y redes sociales. En la portada solo se ve si el mensaje de bienvenida está vacío.',
      validation: (r) => r.required().max(360),
    }),
    cuerpoField(
      'bienvenida',
      'Mensaje de bienvenida',
      'Abre la portada: su primer título es el titular de la web y, debajo, se ve su primer párrafo. Si lo dejas vacío, se usan la frase principal y la presentación corta. Opcional.',
      false,
    ),
    defineField({
      name: 'fotoBienvenida',
      title: 'Foto de la bienvenida (opcional)',
      type: 'foto',
      group: 'portada',
      description: 'Es la foto grande de la portada. Se ve a la derecha, fundida con el fondo por la izquierda: mejor una foto horizontal con la persona a un lado. Si la dejas vacía, se usa la foto de perfil.',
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
      title: 'Datos destacados',
      type: 'array',
      of: [defineArrayMember({type: 'string'})],
      group: 'portada',
      description:
        'Una línea por dato. En la portada se ven los tres primeros, bajo la foto: pon arriba los más importantes y escríbelos cortos. Por ejemplo: «Máster en Neonatología».',
    }),
    defineField({
      name: 'nombreCompleto',
      title: 'Nombre completo (opcional)',
      type: 'string',
      group: 'sobreMi',
      description: 'Tal y como figura en tu colegiación. Por ejemplo: «María Moreyba Borges Luján».',
    }),
    defineField({
      name: 'especialidad',
      title: 'Especialidad (opcional)',
      type: 'string',
      group: 'sobreMi',
      description: 'Se ve junto a tu nombre completo. Por ejemplo: «Especialista en Pediatría y Neonatología».',
    }),
    cuerpoField(
      'bio',
      'Texto de «Sobre mí»',
      'Tu historia, contada con tus palabras. Lo que va antes del primer título se ve en la pestaña «Mi historia»; desde ese título, en «Formación».',
    ),
    defineField({
      name: 'fotosSobreMi',
      title: 'Fotos extra de «Sobre mí» (opcional)',
      type: 'array',
      group: 'sobreMi',
      of: [defineArrayMember({type: 'foto'})],
      description: 'Hasta dos fotos que se ven debajo de tu foto de perfil. Mejor fotos cuadradas.',
      validation: (r) => r.max(2).error('Caben dos fotos como máximo.'),
    }),
    defineField({
      name: 'areas',
      title: 'Áreas de especialización y formación',
      type: 'array',
      group: 'sobreMi',
      description: 'Una tarjeta por área, con su título y la formación que la respalda.',
      of: [
        defineArrayMember({
          type: 'object',
          name: 'area',
          title: 'Área',
          fields: [
            defineField({name: 'titulo', title: 'Área', type: 'string', validation: (r) => r.required().max(60)}),
            defineField({name: 'texto', title: 'Formación y experiencia', type: 'text', rows: 3, validation: (r) => r.required().max(400)}),
          ],
          preview: {select: {title: 'titulo', subtitle: 'texto'}},
        }),
      ],
    }),
    defineField({
      name: 'centros',
      title: 'Dónde trabajo',
      type: 'array',
      group: 'sobreMi',
      description: 'Hospitales y centros donde pasas consulta o trabajas.',
      of: [
        defineArrayMember({
          type: 'object',
          name: 'centro',
          title: 'Centro',
          fields: [
            defineField({name: 'nombre', title: 'Centro', type: 'string', validation: (r) => r.required().max(120)}),
            defineField({name: 'detalle', title: 'Qué haces allí', type: 'string', validation: (r) => r.max(160)}),
          ],
          preview: {select: {title: 'nombre', subtitle: 'detalle'}},
        }),
      ],
    }),
  ],
  preview: {select: {title: 'nombre', subtitle: 'profesion', media: 'foto.imagen'}},
})
