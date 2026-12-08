import type { Contacto, Perfil } from './types';

/** Datos estructurados de la pediatra (schema.org/Physician). */
export function physicianLd(perfil: Perfil, contacto: Contacto, siteUrl: URL, fotoUrl?: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Physician',
    name: `Dra. ${perfil.nombre}`,
    description: perfil.intro,
    medicalSpecialty: 'Pediatric',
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
