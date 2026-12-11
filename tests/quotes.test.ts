import { describe, expect, it } from 'vitest'
import { filterQuotes } from '../src/quotes.js'

describe('filterQuotes', () => {
  it('returns only quotes in the requested category', () => {
    const result = filterQuotes('coding')

    expect(result).toHaveLength(2)
    expect(result.every(quote => quote.category === 'coding')).toBe(true)
  })

  it('returns an empty array for an unknown category', () => {
    expect(filterQuotes('unknown')).toEqual([])
  })
})
