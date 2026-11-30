import { describe, expect, it } from 'vitest'
import { listingStatusSchema } from './schema.ts'

describe('listingStatusSchema', () => {
  it('accepts published', () => {
    expect(listingStatusSchema.parse('published')).toBe('published')
  })

  it('rejects an unknown status', () => {
    expect(() => listingStatusSchema.parse('live')).toThrow()
  })
})
