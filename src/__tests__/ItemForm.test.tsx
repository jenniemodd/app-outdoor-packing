import { describe, it, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import ItemForm from '../components/ItemForm'

describe('ItemForm', () => {
  it('skickar ifyllda uppgifter till onSave och tömmer formuläret', async () => {
    const user = userEvent.setup()
    const onSave = vi.fn().mockResolvedValue(true)

    render(<ItemForm onSave={onSave} />)

    await user.type(screen.getByLabelText('Namn'), 'Pannlampa')
    await user.click(screen.getByLabelText('Kläder'))
    await user.click(screen.getByLabelText('Vandring'))
    await user.click(screen.getByRole('button', { name: 'Lägg till pryl' }))

    expect(onSave).toHaveBeenCalledWith({
      title: 'Pannlampa',
      subtitle: '',
      category: 'Kläder',
      status: 'Har',
      tags: ['vandring'],
    })
    expect(screen.getByLabelText('Namn')).toHaveValue('')
  })
})