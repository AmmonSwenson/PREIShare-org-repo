import { SavePropertyButton } from '../listings/SavePropertyButton'

export type SearchHit = {
  id: string
  title: string
  description: string | null
  city?: string | null
  similarity: number
}

function snippet(text: string | null, max = 160): string {
  if (!text) return 'No description.'
  const trimmed = text.trim()
  if (trimmed.length <= max) return trimmed
  return `${trimmed.slice(0, max).trimEnd()}…`
}

export function SearchResults({ results }: { results: SearchHit[] }) {
  if (results.length === 0) {
    return null
  }

  return (
    <ol className="mt-8 m-0 list-decimal space-y-4 pl-5">
      {results.map((hit) => (
        <li key={hit.id} className="text-[var(--sea-ink)]">
          <strong>{hit.title}</strong>
          {hit.city ? (
            <span className="text-[var(--sea-ink-soft)]"> · {hit.city}</span>
          ) : null}
          <div className="mt-1 text-sm leading-6 text-[var(--sea-ink-soft)]">
            {snippet(hit.description)}
          </div>
          <div className="mt-1 text-sm">
            Similarity:{' '}
            {typeof hit.similarity === 'number' && Number.isFinite(hit.similarity)
              ? hit.similarity.toFixed(3)
              : '—'}
          </div>
          <div className="mt-3">
            <SavePropertyButton propertyId={hit.id} initiallySaved={false} />
          </div>
        </li>
      ))}
    </ol>
  )
}
