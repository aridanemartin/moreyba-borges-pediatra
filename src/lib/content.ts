import { createClient } from '@sanity/client';
import { createImageUrlBuilder } from '@sanity/image-url';
import { projectId, dataset } from '../../sanity/env';
import type { Articulo, Contacto, Foto, Legal, Perfil, Taller } from './types';

// Todo el contenido se lee del panel de Sanity (en /admin) al compilar la web.
const client = createClient({ projectId, dataset, apiVersion: '2025-01-01', useCdn: false });
const builder = createImageUrlBuilder({ projectId, dataset });

type ImagenSanity = { asset: { _ref: string }; crop?: unknown; hotspot?: unknown };

/** Imagen para compartir el enlace (Open Graph): 1200×630 en JPG, recortada en el punto de interés. */
const ogImageUrl = (imagen?: ImagenSanity | null) =>
  imagen?.asset ? builder.image(imagen).width(1200).height(630).fit('crop').format('jpg').quality(80).url() : undefined;

/** Consulta Sanity con caché por compilación y un error claro si el panel no responde. */
const cache = new Map<string, Promise<unknown>>();
function fetchSanity<T>(recurso: string, query: string, params: Record<string, unknown> = {}): Promise<T> {
  const key = query + JSON.stringify(params);
  if (!cache.has(key)) {
    cache.set(
      key,
      client.fetch<T>(query, params).catch((e: Error) => {
        cache.delete(key);
        throw new Error(`No se pudo leer ${recurso} del panel (Sanity, proyecto ${projectId}): ${e.message}`);
      }),
    );
  }
  return cache.get(key) as Promise<T>;
}

const PHOTO = `{ "url": imagen.asset->url, "alt": descripcion }`;
const photo = (field: string) => `select(defined(${field}.imagen.asset) => ${field}${PHOTO})`;
const share = (field: string) => `select(defined(${field}.imagen.asset) => ${field}.imagen{asset, crop, hotspot})`;
const BODY = (field: string) => `coalesce(${field}[]{
  _type, _key, style, listItem, level, children, markDefs,
  "url": select(_type == "foto" => imagen.asset->url),
  "alt": select(_type == "foto" => descripcion)
}, [])`;

/** Redimensiona la foto en el CDN de Sanity y la sirve en un formato moderno. */
export const imageUrl = (foto: Foto, width = 1200, height?: number) =>
  foto.url.includes('cdn.sanity.io')
    ? `${foto.url}?w=${width}${height ? `&h=${height}&fit=crop` : ''}&auto=format&q=80`
    : foto.url;

/** srcset con varios anchos para imágenes responsivas. */
export const imageSrcset = (foto: Foto, widths = [400, 800, 1200], ratio?: number) =>
  foto.url.includes('cdn.sanity.io')
    ? widths.map((w) => `${imageUrl(foto, w, ratio ? Math.round(w * ratio) : undefined)} ${w}w`).join(', ')
    : undefined;

const PUBLICADO = `!(_id in path("drafts.**"))`;

const ARTICULO = `{
  "id": _id, "slug": slug.current, titulo, categoria, fecha, resumen, enlaceInstagram, destacado,
  "portada": ${photo('portada')},
  "cuerpo": ${BODY('cuerpo')},
  "compartir": ${share('portada')}
}`;

type ConCompartir<T> = Omit<T, 'imagenCompartir'> & { compartir?: ImagenSanity | null };

const limpiar = <T extends Record<string, unknown>>(obj: T): T =>
  Object.fromEntries(Object.entries(obj).map(([k, v]) => [k, v ?? undefined])) as T;

const normalizarArticulo = ({ compartir, ...a }: ConCompartir<Articulo>): Articulo =>
  limpiar({ ...a, imagenCompartir: ogImageUrl(compartir) });

export async function getArticulos(): Promise<Articulo[]> {
  const items = await fetchSanity<ConCompartir<Articulo>[]>(
    'los artículos del blog',
    `*[_type == "articulo" && ${PUBLICADO} && defined(slug.current)] | order(fecha desc, _createdAt desc) ${ARTICULO}`,
  );
  return items.map(normalizarArticulo);
}

const TALLER = `{
  "id": _id, "slug": slug.current, titulo, estado, gancho, resumen, fecha, horario, precio, plazas,
  lugar, direccion, enlaceReserva,
  "incluye": coalesce(incluye, []),
  "programa": coalesce(programa[]{ titulo, "puntos": coalesce(puntos, []) }, []),
  "cuerpo": ${BODY('cuerpo')},
  "foto": ${photo('foto')},
  "compartir": ${share('foto')}
}`;

export async function getTalleres(): Promise<Taller[]> {
  const items = await fetchSanity<ConCompartir<Taller>[]>(
    'los talleres',
    `*[_type == "taller" && ${PUBLICADO} && defined(slug.current)] | order(fecha desc) ${TALLER}`,
  );
  return items.map(({ compartir, ...t }) => limpiar({ ...t, imagenCompartir: ogImageUrl(compartir) }));
}

/** El próximo taller con plazas abiertas o completo (no los ya celebrados). */
export async function getProximoTaller(hoy = new Date().toISOString().slice(0, 10)): Promise<Taller | undefined> {
  const talleres = await getTalleres();
  return talleres
    .filter((t) => t.estado !== 'celebrado' && t.fecha >= hoy)
    .sort((a, b) => a.fecha.localeCompare(b.fecha))[0];
}

export async function getPerfil(): Promise<Perfil> {
  const perfil = await fetchSanity<Perfil | null>(
    'el perfil',
    `*[_id == "perfil"][0]{
      nombre, profesion, titular, intro, datoCifra, datoTexto, nombreCompleto, especialidad,
      "areas": coalesce(areas[]{titulo, texto}, []),
      "centros": coalesce(centros[]{nombre, detalle}, []),
      "foto": ${photo('foto')},
      "fotoBienvenida": ${photo('fotoBienvenida')},
      "fotosSobreMi": coalesce(fotosSobreMi[defined(imagen.asset)]${PHOTO}, []),
      "temas": coalesce(temas, []),
      "credenciales": coalesce(credenciales, []),
      "bio": ${BODY('bio')},
      "bienvenida": ${BODY('bienvenida')}
    }`,
  );
  if (!perfil) throw new Error('Falta la ficha «Sobre mí y portada» en el panel de Sanity.');
  return limpiar(perfil);
}

export const getContacto = async () =>
  limpiar(
    (await fetchSanity<Contacto | null>(
      'los datos de contacto',
      `*[_id == "contacto"][0]{ whatsapp, telefono, email, centro, direccion, horario, mapa, reserva, instagram, "foto": ${photo('foto')} }`,
    )) ?? {},
  );

export const getLegal = async () =>
  limpiar(
    (await fetchSanity<Legal | null>(
      'los datos legales',
      `*[_id == "legal"][0]{ titular, nif, domicilio, email, colegio, colegiado, titulacion }`,
    )) ?? {},
  );

/** Mantiene los saltos de línea (horarios). */
export const splitLines = (text?: string) => (text ?? '').split('\n').map((l) => l.trim()).filter(Boolean);
