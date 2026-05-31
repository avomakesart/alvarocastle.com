import {
  type RouteConfig,
  index,
  prefix,
  route,
} from '@react-router/dev/routes'

export default [
  route('sitemap.xml', 'routes/sitemap[.]xml.ts'),
  ...prefix(':lang', [
    index('routes/home.tsx'),
    route('about', 'routes/about.tsx'),
    route('og/about.png', 'routes/og/og.about.png.tsx'),
    route('work', 'routes/work.tsx'),
    route('og/work.png', 'routes/og/og.work.png.tsx'),
    route('work/:projectId', 'routes/project-details.tsx'),
    route('og/work/:projectId.png', 'routes/og/og.project.png.tsx'),
    route('writing', 'routes/writing.tsx'),
    route('og/writing.png', 'routes/og/og.writing.png.tsx'),
    route('writing/:postId', 'routes/writing-details.tsx'),
    route('og/writing/:postId.png', './routes/og/og.post.png.tsx'),
    route('contact', 'routes/contact.tsx'),
    route('og/contact.png', 'routes/og/og.contact.png.tsx'),
  ]),
  route('/api/likes/:slug', 'routes/api.like.$slug.ts'),
] satisfies RouteConfig
