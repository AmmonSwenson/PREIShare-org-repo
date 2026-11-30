import { describe, expect, it } from 'vitest'
import {
  assertEmbeddingDimension,
  buildEmbeddingText,
} from './generate.ts'
import { EMBEDDING_DIMENSIONS } from './types.ts'

describe('buildEmbeddingText', () => {
  it('joins trimmed title and description with a blank line', () => {
    expect(
      buildEmbeddingText({
        title: '  Cabin  ',
        description: '  Near the lake  ',
      }),
    ).toBe('Cabin\n\nNear the lake')
  })

  it('drops an empty description and never includes city', () => {
    expect(buildEmbeddingText({ title: 'Lodge', description: '   ' })).toBe(
      'Lodge',
    )
  })
})

describe('assertEmbeddingDimension', () => {
  it('accepts a finite vector of length 1536', () => {
    expect(
      assertEmbeddingDimension(Array(EMBEDDING_DIMENSIONS).fill(0.1)),
    ).toBe(true)
  })

  it('rejects the wrong length', () => {
    expect(assertEmbeddingDimension([1, 2, 3])).toBe(false)
  })
})
