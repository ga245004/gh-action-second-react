import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { test, expect } from 'vitest'
import React from 'react';
import App from './App'

test('renders heading and increments count when button clicked', async () => {
  render(<App />)

  // heading
  expect(screen.getByText('Vite + React')).toBeInTheDocument()

  // initial button state
  const button = screen.getByRole('button', { name: /count is 0/i })
  expect(button).toBeInTheDocument()

  // click increments count
  await userEvent.click(button)
  expect(screen.getByRole('button', { name: /count is 1/i })).toBeInTheDocument()
})
