import { describe, expect, it } from 'vitest'
import { savedRowBelongsToUser } from './saved-properties.ts'

describe('savedRowBelongsToUser', () => {
  it('returns true when the row user id and the signed-in user id are the same non-empty string', () => {
    expect(savedRowBelongsToUser('user-a', 'user-a')).toBe(true)
  })

  it('returns false when the row belongs to a different investor', () => {
    expect(savedRowBelongsToUser('user-a', 'user-b')).toBe(false)
  })

  it('returns false when the signed-in user id is missing', () => {
    expect(savedRowBelongsToUser('user-a', null)).toBe(false)
    expect(savedRowBelongsToUser('user-a', undefined)).toBe(false)
    expect(savedRowBelongsToUser('user-a', '')).toBe(false)
  })

  it('returns false when the row user id is missing', () => {
    expect(savedRowBelongsToUser(null, 'user-a')).toBe(false)
    expect(savedRowBelongsToUser(undefined, 'user-a')).toBe(false)
    expect(savedRowBelongsToUser('', 'user-a')).toBe(false)
  })
})
