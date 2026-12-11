import { Link, createFileRoute, redirect } from '@tanstack/react-router'
import { MoreLikeThis } from '../components/saved/MoreLikeThis'
import { getSession } from '../lib/auth/session'
import { listSavedProperties } from '../server/saved-properties'
import type { SavedProperty } from '../types/saved-property'

type SavedPageData = {
  saved: SavedProperty[]
}

export const Route = createFileRoute('/saved')({
  beforeLoad: async () => {
    const session = await getSession()
    if (!session) {
      throw redirect({ to: '/login' })
    }
  },
  loader: async (): Promise<SavedPageData> => {
    const result = await listSavedProperties()
    if (!result.ok) {
      throw new Error('Could not load shortlist')
    }
    return { saved: result.items }
  },
  errorComponent: SavedError,
  component: SavedPage,
})

function SavedPage() {
  const { saved } = Route.useLoaderData()

  return (
    <main className="page-wrap px-4 py-12">
      <section className="island-shell rounded-2xl p-6 sm:p-8">
        <p className="island-kicker mb-2">Private shortlist</p>
        <h1 className="display-title mb-3 text-4xl font-bold text-[var(--sea-ink)] sm:text-5xl">
          Saved properties
        </h1>
        {saved.length === 0 ? (
          <section>
            <p className="mb-4 text-base text-[var(--sea-ink-soft)]">
              You have not saved any properties yet.
            </p>
            <Link
              to="/search"
              className="font-semibold text-[var(--lagoon-deep)]"
            >
              Search properties
            </Link>
          </section>
        ) : (
          <ul className="m-0 list-none space-y-8 p-0">
            {saved.map((item) => (
              <li key={item.id}>
                <p className="mb-3 text-lg font-semibold text-[var(--sea-ink)]">
                  {item.listing.title}
                </p>
                <MoreLikeThis propertyId={item.property_id} />
              </li>
            ))}
          </ul>
        )}
      </section>
    </main>
  )
}

function SavedError() {
  return (
    <main className="page-wrap px-4 py-12">
      <section className="island-shell rounded-2xl p-6 sm:p-8">
        <h1 className="display-title mb-3 text-4xl font-bold text-[var(--sea-ink)]">
          Saved properties
        </h1>
        <p className="m-0 text-base text-[var(--sea-ink-soft)]">
          We could not load your shortlist. Please try again.
        </p>
      </section>
    </main>
  )
}
