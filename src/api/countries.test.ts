import { describe, expect, it } from 'vitest'
import { COUNTRIES, DEFAULT_COUNTRY, findCountry, isSupportedCountry, searchCountries } from './countries.ts'

const names = (query: string) => searchCountries(query).map((country) => country.name)

describe('COUNTRIES', () => {
  it('has unique lowercase two-letter codes', () => {
    const codes = COUNTRIES.map((country) => country.code)

    expect(new Set(codes).size).toBe(codes.length)
    expect(codes.every((code) => /^[a-z]{2}$/.test(code))).toBe(true)
  })

  it('is sorted by name', () => {
    const sorted = [...COUNTRIES].sort((a, b) => a.name.localeCompare(b.name, 'en'))

    expect(COUNTRIES.map((country) => country.name)).toEqual(sorted.map((country) => country.name))
  })

  it('includes the default country', () => {
    expect(isSupportedCountry(DEFAULT_COUNTRY)).toBe(true)
  })
})

describe('findCountry', () => {
  it('looks up a country by code, ignoring case', () => {
    expect(findCountry('IN')?.name).toBe('India')
    expect(findCountry('zz')).toBeUndefined()
  })
})

describe('searchCountries', () => {
  it('returns every country for a blank query', () => {
    expect(searchCountries('  ')).toBe(COUNTRIES)
  })

  it('matches names case-insensitively, prefix matches first', () => {
    expect(names('ind')).toEqual(['India', 'Indonesia'])
    expect(names('GUI')).toEqual(['Guinea-Bissau', 'Papua New Guinea', 'Anguilla'])
  })

  it('puts an exact code match first', () => {
    expect(names('in')[0]).toBe('India')
    expect(names('DE')[0]).toBe('Germany')
  })

  it('matches words inside a name', () => {
    expect(names('kingdom')).toEqual(['United Kingdom'])
    expect(names('zealand')).toEqual(['New Zealand'])
  })

  it('matches aliases', () => {
    expect(names('uk')).toContain('United Kingdom')
    expect(names('usa')).toEqual(['United States'])
    expect(names('turkey')).toEqual(['Türkiye'])
  })

  it('ignores accents and apostrophes', () => {
    expect(names('cote d')).toEqual(['Côte d’Ivoire'])
    expect(names('sao tome')).toEqual(['São Tomé and Príncipe'])
    expect(names('turk')[0]).toBe('Türkiye')
  })

  it('returns nothing when no country matches', () => {
    expect(searchCountries('atlantis')).toEqual([])
  })
})
