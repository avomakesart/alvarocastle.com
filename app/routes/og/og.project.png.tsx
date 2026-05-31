import { ImageResponse } from '@vercel/og'
import type { LoaderFunctionArgs } from 'react-router'
import { getWorkEntry } from '~/lib/graphql/queries/work-entry'
import { getLocale } from '~/lib/lang'

export async function loader({ params }: LoaderFunctionArgs) {
  const projectId = params.projectId
  const locale = getLocale(params.lang)

  if (!projectId) {
    throw new Response('Missing projectId', { status: 400 })
  }

  const post = await getWorkEntry({
    variables: { slug: projectId, locales: [locale] },
  })

  if (!post) {
    throw new Response('Post not found', { status: 404 })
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
        alvarocastle.com/{locale}/work
      </div>

      <div style={{ fontSize: 72, fontWeight: 700, lineHeight: 1.05 }}>
        {post.workEntry?.title}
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
