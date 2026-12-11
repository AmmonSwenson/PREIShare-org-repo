import { useEffect, useState } from 'react'
import { createServerFn, useServerFn } from '@tanstack/react-start'

const MAX_SIMILAR = 3

type SimilarListing = {
  id: string
  title: string
}

type MoreLikeThisProps = {
  propertyId: string
}

type SimilarLoadResult =
  | { ok: true; items: SimilarListing[] }
  | { ok: false }

/**
 * Thin server forwarder. Looks up catalog listing text for this property id,
 * then calls searchPropertiesByText in src/lib/property-search.ts (which
 * already invokes match_properties). Does not query saved_properties.
 */
const loadSimilarListings = createServerFn({ method: 'POST' })
  .validator((input: unknown) => {
    if (typeof input !== 'object' || input === null) {
      throw new Error('Invalid similar-listings request')
    }
    const record = input as { propertyId?: unknown }
    const propertyId =
      typeof record.propertyId === 'string' ? record.propertyId.trim() : ''
    if (!propertyId) {
      throw new Error('A property id is required')
    }
    return { propertyId }
  })
  .handler(async ({ data }): Promise<SimilarLoadResult> => {
    const { createServerSupabaseClient } = await import(
      '../../lib/supabase/server'
    )
    const { searchPropertiesByText } = await import('../../lib/property-search')
    const supabase = createServerSupabaseClient()
    const { data: listing, error } = await supabase
      .from('properties')
      .select('title, description')
      .eq('id', data.propertyId)
      .maybeSingle()

    if (error || !listing || typeof listing !== 'object') {
      return { ok: true, items: [] }
    }
    const record = listing as { title?: unknown; description?: unknown }
    const title = typeof record.title === 'string' ? record.title.trim() : ''
    const description =
      typeof record.description === 'string' ? record.description.trim() : ''
    const query = [title, description].filter((part) => part.length > 0).join(' ')
    if (!query) {
      return { ok: true, items: [] }
    }

    const matches = await searchPropertiesByText(query, MAX_SIMILAR + 2)
    const others = matches
      .filter((row) => row.id !== data.propertyId)
      .slice(0, MAX_SIMILAR)
      .map((row) => ({ id: row.id, title: row.title }))
    return { ok: true, items: others }
  })

export function MoreLikeThis({ propertyId }: MoreLikeThisProps) {
  const loadSimilarFn = useServerFn(loadSimilarListings)
  const [items, setItems] = useState<SimilarListing[]>([])
  const [status, setStatus] = useState<'loading' | 'ready' | 'error'>('loading')

  useEffect(() => {
    let ignore = false

    async function loadSimilar() {
      if (!propertyId) {
        if (!ignore) {
          setItems([])
          setStatus('ready')
        }
        return
      }
      try {
        const result = await loadSimilarFn({ data: { propertyId } })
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
  }, [loadSimilarFn, propertyId])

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
