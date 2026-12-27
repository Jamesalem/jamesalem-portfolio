import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = { title: 'Page not found' }

export default function NotFound() {
  return (
    <main className="missing">
      <div className="wrap">
        <h1>This page isn’t here</h1>
        <p className="lead">The address may have changed when the site was rebuilt.</p>
        <p className="actions">
          <Link className="button" href="/">
            Go to the home page
          </Link>
        </p>
      </div>
    </main>
  )
}
