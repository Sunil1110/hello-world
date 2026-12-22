import { Fragment, useEffect, useId, useMemo, useRef, useState, type KeyboardEvent } from 'react'
import { POPULAR_COUNTRIES, findCountry, searchCountries } from '../api/countries.ts'

interface CountryPickerProps {
  /** Selected country code. */
  value: string
  onChange: (code: string) => void
}

/**
 * On touch devices the search box is not focused automatically, so the
 * on-screen keyboard does not cover the list before the user asks to type.
 */
function isTouchDevice(): boolean {
  return typeof window.matchMedia === 'function' && window.matchMedia('(pointer: coarse)').matches
}

/**
 * Storefront picker: a button that opens a searchable list of countries,
 * with the popular ones grouped at the top until the user starts typing.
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
  const justOpened = useRef(false)

  const selectedName = findCountry(value)?.name ?? value.toUpperCase()
  const matches = useMemo(() => searchCountries(query), [query])
  const browsing = query.trim() === ''
  const active = matches[Math.min(activeIndex, matches.length - 1)]
  const optionId = (code: string) => `${listId}-${code}`

  const openPicker = () => {
    setQuery('')
    setActiveIndex(Math.max(0, searchCountries('').findIndex((country) => country.code === value)))
    justOpened.current = true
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

  // Keep the highlighted option visible.
  useEffect(() => {
    const list = listRef.current
    const option = list?.querySelector<HTMLElement>('[data-active="true"]')
    if (!open || !list || !option) return

    if (justOpened.current) {
      // Leave the list at the top, where the popular countries are, unless the
      // selected country is further down; then bring it to the middle.
      justOpened.current = false
      const optionBottom = option.offsetTop + option.offsetHeight // The list is the offset parent.
      if (optionBottom > list.clientHeight) option.scrollIntoView?.({ block: 'center' })
    } else if (active === matches[0]) {
      list.scrollTop = 0 // Also reveals the group heading above the first option.
    } else {
      option.scrollIntoView?.({ block: 'nearest' })
    }
  }, [open, active, matches])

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
            autoFocus={!isTouchDevice()}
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
              <Fragment key={country.code}>
                {browsing && index === 0 && (
                  <li className="country-picker__heading" role="presentation">
                    Popular
                  </li>
                )}
                {browsing && index === POPULAR_COUNTRIES.length && (
                  <li className="country-picker__heading" role="presentation">
                    All other countries
                  </li>
                )}
                <li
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
              </Fragment>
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
