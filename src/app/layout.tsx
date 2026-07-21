import '@/styles/globals.css'
import { Analytics } from "@vercel/analytics/next"
import { SpeedInsights } from "@vercel/speed-insights/next"

export const metadata = {
  title: 'Iyanuoluwa Akeju | Full-Stack Developer',
  description: 'Portfolio showcasing software engineering expertise in scalable applications, security, and compliance-driven systems.',
  icons: [
    { rel: 'apple-touch-icon', sizes: '180x180', url: '/apple-touch-icon.png' },
    { rel: 'icon', type: 'image/png', sizes: '32x32', url: '/favicon-32x32.png' },
    { rel: 'icon', type: 'image/png', sizes: '16x16', url: '/favicon-16x16.png' },
    { rel: 'shortcut icon', url: '/favicon.ico' },
    { rel: 'manifest', url: '/site.webmanifest' },
  ],
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="bg-slate-950 text-slate-50 antialiased relative min-h-screen">
        {/* Fixed Premium Background Systems */}
        <div className="fixed inset-0 grid-bg -z-20 pointer-events-none" />
        <div className="fixed inset-0 radial-mesh -z-20 pointer-events-none" />
        
        {children}
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  )
}