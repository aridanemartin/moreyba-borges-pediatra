import type {StructureBuilder, StructureResolver} from 'sanity/structure'

const single = (S: StructureBuilder, type: string, title: string) =>
  S.listItem().title(title).id(type).child(S.document().schemaType(type).documentId(type).title(title))

const typeList = (S: StructureBuilder, type: string, title: string) =>
  S.listItem().title(title).child(S.documentTypeList(type).title(title))

// El menú del panel sigue el orden de la web.
export const structure: StructureResolver = (S) =>
  S.list()
    .title('¿Qué quieres cambiar?')
    .items([
      typeList(S, 'articulo', '1 · Blog: consejos y novedades'),
      typeList(S, 'taller', '2 · Talleres'),
      single(S, 'perfil', '3 · Sobre mí y portada'),
      single(S, 'contacto', '4 · Contacto y consulta'),
      single(S, 'legal', '5 · Datos legales'),
    ])
