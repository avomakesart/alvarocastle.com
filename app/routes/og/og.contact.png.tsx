import { ImageResponse } from '@vercel/og'
import type { LoaderFunctionArgs } from 'react-router'
import { getAbout } from '~/lib/graphql/queries/about'
import { getContactPage } from '~/lib/graphql/queries/contact'
import { getLocale } from '~/lib/lang'

export async function loader({ params }: LoaderFunctionArgs) {
  const locale = getLocale(params.lang)
  const { contacts } = await getContactPage({
    variables: { locales: [locale] },
  })
  const contactData = contacts[0]

  if (!contactData) {
    throw new Response('About data not found', { status: 404 })
  }

  return new ImageResponse(
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        padding: 72,
        background: '#0f172a',
        color: 'white',
      }}
    >
      <div style={{ display: 'flex', fontSize: 28, color: '#94a3b8' }}>
        alvarocastle.com/{locale}/about
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        <div style={{ fontSize: 72, fontWeight: 700, lineHeight: 1.05 }}>
          {contactData.headline}
        </div>
        <div style={{ fontSize: 24, fontWeight: 500, lineHeight: 1.05 }}>
          {contactData.pageDescription}
        </div>
      </div>

      <div style={{ fontSize: 30 }}>Alvaro Castillo - Creative Engineering</div>
    </div>,
    {
      width: 1200,
      height: 630,
      headers: {
        'Cache-Control': 'public, max-age=86400',
      },
    }
  )
}
