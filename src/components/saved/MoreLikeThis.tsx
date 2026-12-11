import { useEffect, useState } from 'react'
import { createServerFn, useServerFn } from '@tanstack/react-start'
import type { SavedProperty } from '../../types/saved-property'

const MAX_SIMILAR = 3

type SimilarListing = {
  id: string
  title: string
}

type MoreLikeThisProps = {
  saved: SavedProperty
}

type SimilarLoadResult =
  | { ok: true; items: SimilarListing[] }
  | { ok: false }

/**
 * Thin server forwarder. Calls the existing Sprint 5 helper
 * searchPropertiesByText in src/lib/property-search.ts (which already
 * invokes match_properties). Does not define a second match function.
 */
const loadSimilarListings = createServerFn({ method: 'POST' })
  .validator((input: unknown) => {
    if (typeof input !== 'object' || input === null) {
      throw new Error('Invalid similar-listings request')
    }
    const record = input as { query?: unknown; excludeId?: unknown }
    const query = typeof record.query === 'string' ? record.query.trim() : ''
    const excludeId =
      typeof record.excludeId === 'string' ? record.excludeId : ''
    return { query, excludeId }
  })
  .handler(async ({ data }): Promise<SimilarLoadResult> => {
    const { searchPropertiesByText } = await import('../../lib/property-search')
    const matches = await searchPropertiesByText(data.query, MAX_SIMILAR + 2)
    const others = matches
      .filter((row) => row.id !== data.excludeId)
      .slice(0, MAX_SIMILAR)
      .map((row) => ({ id: row.id, title: row.title }))
    return { ok: true, items: others }
  })

function listingQueryText(saved: SavedProperty): string {
  const title = saved.listing.title.trim()
  const description = (saved.listing.description ?? '').trim()
  return [title, description].filter((part) => part.length > 0).join(' ')
}

export function MoreLikeThis({ saved }: MoreLikeThisProps) {
  const propertyId = saved.property_id
  const query = listingQueryText(saved)
  const loadSimilarFn = useServerFn(loadSimilarListings)
  const [items, setItems] = useState<SimilarListing[]>([])
  const [status, setStatus] = useState<'loading' | 'ready' | 'error'>('loading')

  useEffect(() => {
    let ignore = false

    async function loadSimilar() {
      if (!query) {
        if (!ignore) {
          setItems([])
          setStatus('ready')
        }
        return
      }
      try {
        const result = await loadSimilarFn({
          data: { query, excludeId: propertyId },
        })
        if (!ignore) {
          if (!result.ok) {
            setStatus('error')
            return
          }
          setItems(result.items)
          setStatus('ready')
        }
      } catch {
        if (!ignore) {
          setStatus('error')
        }
      }
    }

    void loadSimilar()
    return () => {
      ignore = true
    }
  }, [loadSimilarFn, propertyId, query])

  if (status === 'loading') {
    return <p>Looking for similar listings…</p>
  }

  if (status === 'error') {
    return <p>Similar listings could not be loaded. Try again later.</p>
  }

  if (items.length === 0) {
    return <p>No similar listings yet.</p>
  }

  return (
    <section>
      <h2>More like this</h2>
      <ul>
        {items.map((item) => (
          <li key={item.id}>{item.title}</li>
        ))}
      </ul>
    </section>
  )
}
