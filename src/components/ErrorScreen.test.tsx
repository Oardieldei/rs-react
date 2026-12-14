import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import ErrorScreen from './ErrorScreen';

describe('ErrorScreen', () => {
  it('renders error message and fix button', () => {
    render(<ErrorScreen resetPage={vi.fn()} />);

    expect(screen.getByText('Запланированная ошибка!')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Пофиксить' })).toBeInTheDocument();
  });

  it('calls resetPage when fix button is clicked', () => {
    const resetPage = vi.fn();

    render(<ErrorScreen resetPage={resetPage} />);

    fireEvent.click(screen.getByRole('button', { name: 'Пофиксить' }));

    expect(resetPage).toHaveBeenCalledTimes(1);
  });
});
