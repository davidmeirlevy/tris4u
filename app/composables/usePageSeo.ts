import { site, type PageSeo } from '~/utils/site'
import { offeredServices } from '~/utils/services'

export function usePageSeo(page: PageSeo) {
  const canonical = `${site.url}${page.path === '/' ? '' : page.path}`

  useSeoMeta({
    title: page.title,
    description: page.description,
    ogTitle: page.title,
    ogDescription: page.description,
    ogType: 'website',
    ogLocale: 'he_IL',
    ogUrl: canonical,
    ogSiteName: site.shortName,
    twitterCard: 'summary',
    twitterTitle: page.title,
    twitterDescription: page.description,
  })

  useHead({
    link: [{ rel: 'canonical', href: canonical }],
    script: [
      {
        type: 'application/ld+json',
        innerHTML: JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'LocalBusiness',
          name: site.name,
          description: site.defaultDescription,
          telephone: site.phoneTel,
          url: site.url,
          areaServed: {
            '@type': 'GeoCircle',
            geoMidpoint: {
              '@type': 'GeoCoordinates',
              latitude: 32.0853,
              longitude: 34.7818,
            },
            geoRadius: '25000',
          },
          priceRange: `₪${site.priceWithVat}`,
          hasOfferCatalog: {
            '@type': 'OfferCatalog',
            name: 'שירותי תיקון',
            itemListElement: offeredServices.map((service, index) => ({
              '@type': 'Offer',
              position: index + 1,
              itemOffered: {
                '@type': 'Service',
                name: service.title,
                description: service.description,
              },
            })),
          },
          address: {
            '@type': 'PostalAddress',
            addressLocality: site.city,
            addressRegion: site.area,
            addressCountry: 'IL',
          },
        }),
      },
    ],
  })
}
