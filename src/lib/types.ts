export type Foto = { url: string; alt: string };

export type Span = { _key?: string; text?: string; marks?: string[] };
export type MarkDef = { _key: string; _type: string; href?: string };

export type BloqueTexto = {
  _type: 'block';
  _key?: string;
  style?: string;
  listItem?: string;
  level?: number;
  children?: Span[];
  markDefs?: MarkDef[];
};

export type BloqueFoto = { _type: 'foto'; _key?: string; url: string; alt: string };

export type Bloque = BloqueTexto | BloqueFoto;

export type Articulo = {
  id: string;
  slug: string;
  titulo: string;
  categoria: string;
  fecha: string;
  resumen: string;
  portada?: Foto;
  cuerpo: Bloque[];
  enlaceInstagram?: string;
  destacado?: boolean;
  /** Imagen para la vista previa al compartir (1200×630). */
  imagenCompartir?: string;
};

export type BloquePrograma = { titulo: string; puntos: string[] };

export type Taller = {
  id: string;
  slug: string;
  titulo: string;
  estado: 'abierto' | 'completo' | 'celebrado';
  gancho?: string;
  resumen: string;
  fecha: string;
  horario?: string;
  precio?: string;
  plazas?: string;
  lugar?: string;
  direccion?: string;
  incluye: string[];
  programa: BloquePrograma[];
  cuerpo: Bloque[];
  foto?: Foto;
  enlaceReserva?: string;
  imagenCompartir?: string;
};

export type Perfil = {
  nombre: string;
  profesion: string;
  titular: string;
  intro: string;
  foto?: Foto;
  fotoBienvenida?: Foto;
  fotosSobreMi: Foto[];
  datoCifra?: string;
  datoTexto?: string;
  temas: string[];
  credenciales: string[];
  nombreCompleto?: string;
  especialidad?: string;
  areas: { titulo: string; texto: string }[];
  centros: { nombre: string; detalle?: string }[];
  bio: Bloque[];
  bienvenida: Bloque[];
};

export type Contacto = {
  whatsapp?: string;
  telefono?: string;
  email?: string;
  centro?: string;
  direccion?: string;
  horario?: string;
  mapa?: string;
  reserva?: string;
  instagram?: string;
  foto?: Foto;
};

export type Legal = {
  titular?: string;
  nif?: string;
  domicilio?: string;
  email?: string;
  colegio?: string;
  colegiado?: string;
  titulacion?: string;
};
