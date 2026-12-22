import { useEffect, useId, useMemo, useRef, useState, type KeyboardEvent } from 'react'
import { COUNTRIES, findCountry, searchCountries } from '../api/countries.ts'

interface CountryPickerProps {
  /** Selected country code. */
  value: string
  onChange: (code: string) => void
}

/**
 * Storefront picker: a button that opens a searchable list of countries.
 * Type to filter by name or code; arrow keys and Enter pick, Escape closes.
 */
export function CountryPicker({ value, onChange }: CountryPickerProps) {
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState('')
  const [activeIndex, setActiveIndex] = useState(0)

  const rootRef = useRef<HTMLDivElement>(null)
  const triggerRef = useRef<HTMLButtonElement>(null)
  const listRef = useRef<HTMLUListElement>(null)
  const listId = useId()

  const selectedName = findCountry(value)?.name ?? value.toUpperCase()
  const matches = useMemo(() => searchCountries(query), [query])
  const active = matches[Math.min(activeIndex, matches.length - 1)]
  const optionId = (code: string) => `${listId}-${code}`

  const openPicker = () => {
    setQuery('')
    setActiveIndex(Math.max(0, COUNTRIES.findIndex((country) => country.code === value)))
    setOpen(true)
  }

  const closePicker = (returnFocus: boolean) => {
    setOpen(false)
    if (returnFocus) triggerRef.current?.focus()
  }

  const choose = (code: string) => {
    onChange(code)
    closePicker(true)
  }

  // Close when the user clicks or taps anywhere outside the picker.
  useEffect(() => {
    if (!open) return
    const onPointerDown = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false)
    }
    document.addEventListener('pointerdown', onPointerDown)
    return () => document.removeEventListener('pointerdown', onPointerDown)
  }, [open])

  // Keep the highlighted option visible while moving through the list.
  useEffect(() => {
    if (!open || !active) return
    const option = listRef.current?.querySelector<HTMLElement>('[data-active="true"]')
    option?.scrollIntoView?.({ block: 'nearest' })
  }, [open, active])

  const onKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    switch (event.key) {
      case 'ArrowDown':
        event.preventDefault()
        setActiveIndex((index) => Math.min(index + 1, matches.length - 1))
        break
      case 'ArrowUp':
        event.preventDefault()
        setActiveIndex((index) => Math.max(Math.min(index, matches.length - 1) - 1, 0))
        break
      case 'Enter':
        event.preventDefault()
        if (active) choose(active.code)
        break
      case 'Escape':
        event.preventDefault()
        closePicker(true)
        break
      case 'Tab':
        closePicker(false)
        break
    }
  }

  return (
    <div className="country-picker" ref={rootRef}>
      <button
        ref={triggerRef}
        type="button"
        className="country-picker__trigger"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={`Storefront: ${selectedName}`}
        onClick={() => (open ? closePicker(false) : openPicker())}
      >
        <span className="country-picker__value">{selectedName}</span>
        <svg className="country-picker__chevron" viewBox="0 0 24 24" aria-hidden="true">
          <path d="m6 9 6 6 6-6" />
        </svg>
      </button>

      {open && (
        <div className="country-picker__popover">
          <input
            className="country-picker__search"
            type="text"
            role="combobox"
            aria-label="Search countries"
            aria-expanded="true"
            aria-controls={listId}
            aria-autocomplete="list"
            aria-activedescendant={active ? optionId(active.code) : undefined}
            placeholder="Search country"
            autoComplete="off"
            spellCheck={false}
            autoFocus
            value={query}
            onChange={(event) => {
              setQuery(event.target.value)
              setActiveIndex(0)
            }}
            onKeyDown={onKeyDown}
          />
          <ul
            ref={listRef}
            id={listId}
            className="country-picker__list"
            role="listbox"
            aria-label="Countries"
            // Keep focus in the search box when an option is clicked.
            onMouseDown={(event) => event.preventDefault()}
          >
            {matches.map((country, index) => (
              <li
                key={country.code}
                id={optionId(country.code)}
                className="country-picker__option"
                role="option"
                aria-selected={country.code === value}
                data-active={country === active}
                onMouseMove={() => setActiveIndex(index)}
                onClick={() => choose(country.code)}
              >
                <span className="country-picker__option-name">{country.name}</span>
                <span className="country-picker__option-code" aria-hidden="true">
                  {country.code.toUpperCase()}
                </span>
              </li>
            ))}
          </ul>
          {matches.length === 0 && (
            <p className="country-picker__empty" role="status">
              No country matches “{query.trim()}”
            </p>
          )}
        </div>
      )}
    </div>
  )
}
