import type { Contacto, Perfil } from './types';

/** Datos estructurados de la pediatra (schema.org/Physician). */
export function physicianLd(perfil: Perfil, contacto: Contacto, siteUrl: URL, fotoUrl?: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Physician',
    name: `Dra. ${perfil.nombreCompleto ?? perfil.nombre}`,
    ...(perfil.nombreCompleto && { alternateName: `Dra. ${perfil.nombre}` }),
    description: perfil.intro,
    medicalSpecialty: 'Pediatric',
    ...(perfil.areas.length > 0 && { knowsAbout: perfil.areas.map((a) => a.titulo) }),
    ...(perfil.centros.length > 0 && {
      hospitalAffiliation: perfil.centros.map((c) => ({ '@type': 'Hospital', name: c.nombre })),
    }),
    url: siteUrl.href,
    ...(fotoUrl && { image: fotoUrl }),
    ...(contacto.whatsapp && { telephone: `+34 ${contacto.whatsapp}` }),
    ...(contacto.direccion && {
      address: {
        '@type': 'PostalAddress',
        streetAddress: contacto.direccion.split('·')[0].trim(),
        addressLocality: 'Las Palmas de Gran Canaria',
        addressRegion: 'Las Palmas',
        addressCountry: 'ES',
      },
    }),
    areaServed: 'Gran Canaria',
    sameAs: [contacto.instagram].filter(Boolean),
  };
}
