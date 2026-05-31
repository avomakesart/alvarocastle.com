import { SITE_URL } from '~/lib/config'
import { getWork } from '~/lib/graphql/queries/work'
import { getWritings } from '~/lib/graphql/queries/writing'
import { getLocale, SUPPORTED_LANGS } from '~/lib/lang'
import { generateSitemap, type SitemapEntry } from '~/lib/sitemap.server'

export async function loader() {
  const localizedEntries = await Promise.all(
    SUPPORTED_LANGS.map(async (lang) => {
      const locale = getLocale(lang)
      const [{ workEntries }, { writingEntries }] = await Promise.all([
        getWork({ variables: { locales: [locale] } }),
        getWritings({ variables: { locales: [locale] } }),
      ])

      return {
        lang,
        workEntries,
        writingEntries,
      }
    })
  )

  const urls: SitemapEntry[] = localizedEntries.flatMap(
    ({ lang, workEntries, writingEntries }) => [
      { url: `${SITE_URL}/${lang}` },
      { url: `${SITE_URL}/${lang}/work` },
      { url: `${SITE_URL}/${lang}/about` },
      { url: `${SITE_URL}/${lang}/writing` },
      { url: `${SITE_URL}/${lang}/contact` },

      ...workEntries?.map((entry) => ({
        url: `${SITE_URL}/${lang}/work/${entry.slug}`,
        lastmod: entry.updatedAt ?? entry.publishedAt,
      })),

      ...writingEntries.map((entry) => ({
        url: `${SITE_URL}/${lang}/writing/${entry.slug}`,
        lastmod: entry.updatedAt ?? entry.publishedAt,
      })),
    ]
  )

  return new Response(generateSitemap(urls), {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
      'Cache-Control': 'public, max-age=3600',
    },
  })
}
