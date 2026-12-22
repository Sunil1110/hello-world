import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import { COUNTRIES, POPULAR_COUNTRIES } from '../api/countries.ts'
import { CountryPicker } from './CountryPicker.tsx'

function setup(value = 'us') {
  const onChange = vi.fn()
  render(
    <>
      <CountryPicker value={value} onChange={onChange} />
      <button type="button">Outside</button>
    </>,
  )
  const trigger = screen.getByRole('button', { name: /^Storefront:/ })
  const open = async () => {
    await userEvent.click(trigger)
    return screen.getByRole('combobox', { name: 'Search countries' })
  }
  const optionNames = () =>
    within(screen.getByRole('listbox')).getAllByRole('option').map((option) => option.textContent)
  return { onChange, trigger, open, optionNames }
}

describe('CountryPicker', () => {
  it('shows the selected country and stays closed until clicked', () => {
    const { trigger } = setup('in')

    expect(trigger).toHaveAccessibleName('Storefront: India')
    expect(trigger).toHaveAttribute('aria-expanded', 'false')
    expect(screen.queryByRole('listbox')).not.toBeInTheDocument()
  })

  it('opens with the search box focused, every country listed, and the current one marked', async () => {
    const { open, trigger } = setup('in')

    const search = await open()

    expect(search).toHaveFocus()
    expect(trigger).toHaveAttribute('aria-expanded', 'true')
    expect(screen.getAllByRole('option')).toHaveLength(COUNTRIES.length)
    expect(screen.getByRole('option', { selected: true })).toHaveTextContent('India')
  })

  it('does not focus the search box on touch devices, so the keyboard stays out of the way', async () => {
    vi.stubGlobal('matchMedia', (query: string) => ({ matches: query === '(pointer: coarse)' }))
    const { open } = setup()

    const search = await open()

    expect(search).not.toHaveFocus()
    expect(screen.getAllByRole('option')).toHaveLength(COUNTRIES.length)
    vi.unstubAllGlobals()
  })

  it('lists popular countries first, under their own heading', async () => {
    const { open, optionNames } = setup()

    await open()

    expect(optionNames().slice(0, 3)).toEqual(['United StatesUS', 'United KingdomGB', 'IndiaIN'])
    const list = screen.getByRole('listbox')
    expect(list.firstElementChild).toHaveTextContent('Popular')
    expect(list.children[POPULAR_COUNTRIES.length + 1]).toHaveTextContent('All other countries')
    expect(list.children[POPULAR_COUNTRIES.length + 2]).toHaveTextContent('Afghanistan')
  })

  it('filters the list as the user types, dropping the group headings', async () => {
    const { open, optionNames } = setup()

    await userEvent.type(await open(), 'ind')

    expect(optionNames()).toEqual(['IndiaIN', 'IndonesiaID'])
    expect(screen.queryByText('Popular')).not.toBeInTheDocument()
    expect(screen.queryByText('All other countries')).not.toBeInTheDocument()
  })

  it('picks a country by clicking it', async () => {
    const { open, onChange, trigger } = setup()

    await userEvent.type(await open(), 'japan')
    await userEvent.click(screen.getByRole('option', { name: 'Japan' }))

    expect(onChange).toHaveBeenCalledExactlyOnceWith('jp')
    expect(screen.queryByRole('listbox')).not.toBeInTheDocument()
    expect(trigger).toHaveFocus()
  })

  it('picks the highlighted country with the keyboard', async () => {
    const { open, onChange } = setup()

    const search = await open()
    await userEvent.type(search, 'ind')
    expect(search).toHaveAttribute('aria-activedescendant', screen.getByRole('option', { name: 'India' }).id)

    await userEvent.keyboard('{ArrowDown}')
    expect(search).toHaveAttribute('aria-activedescendant', screen.getByRole('option', { name: 'Indonesia' }).id)

    await userEvent.keyboard('{ArrowDown}{ArrowUp}{ArrowDown}{Enter}')

    expect(onChange).toHaveBeenCalledExactlyOnceWith('id')
  })

  it('says so when no country matches, and Enter does nothing', async () => {
    const { open, onChange } = setup()

    await userEvent.type(await open(), 'atlantis{Enter}')

    expect(screen.getByRole('status')).toHaveTextContent('No country matches “atlantis”')
    expect(screen.queryAllByRole('option')).toHaveLength(0)
    expect(onChange).not.toHaveBeenCalled()
  })

  it('closes on Escape without changing the country, and clears the search for next time', async () => {
    const { open, onChange, trigger } = setup()

    await userEvent.type(await open(), 'ind{Escape}')

    expect(screen.queryByRole('listbox')).not.toBeInTheDocument()
    expect(trigger).toHaveFocus()
    expect(onChange).not.toHaveBeenCalled()

    expect(await open()).toHaveValue('')
  })

  it('closes when the user clicks elsewhere', async () => {
    const { open } = setup()
    await open()

    await userEvent.click(screen.getByRole('button', { name: 'Outside' }))

    expect(screen.queryByRole('listbox')).not.toBeInTheDocument()
  })
})
