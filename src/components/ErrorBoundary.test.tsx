import { fireEvent, render, screen } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import ErrorBoundary from './ErrorBoundary';
import { useState } from 'react';

vi.mock('./ErrorScreen', () => ({
  default: ({ resetPage }: { resetPage: () => void }) => (
    <div>
      <p>Ошибка приложения</p>
      <button onClick={resetPage}>Сбросить</button>
    </div>
  ),
}));

const ThrowError = ({ shouldThrow }: { shouldThrow: boolean }) => {
  if (shouldThrow) {
    throw new Error('Test error');
  }

  return <p>Рабочее приложение</p>;
};

describe('ErrorBoundary', () => {
  beforeEach(() => {
    vi.spyOn(console, 'error').mockImplementation(() => {});
  });

  it('renders children normally', () => {
    render(
      <ErrorBoundary onReset={vi.fn()}>
        <p>Рабочее приложение</p>
      </ErrorBoundary>,
    );

    expect(screen.getByText('Рабочее приложение')).toBeInTheDocument();
  });

  it('renders ErrorScreen after catching an error', () => {
    render(
      <ErrorBoundary onReset={vi.fn()}>
        <ThrowError shouldThrow />
      </ErrorBoundary>,
    );

    expect(screen.getByText('Ошибка приложения')).toBeInTheDocument();
    expect(screen.queryByText('Рабочее приложение')).not.toBeInTheDocument();
  });

  it('calls onReset and restores children after reset', () => {
    const onReset = vi.fn();

    const App = () => {
      const [shouldThrow, setShouldThrow] = useState(true);

      return (
        <ErrorBoundary
          onReset={() => {
            onReset();
            setShouldThrow(false);
          }}
        >
          <ThrowError shouldThrow={shouldThrow} />
        </ErrorBoundary>
      );
    };

    render(<App />);

    expect(screen.getByText('Ошибка приложения')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Сбросить' }));

    expect(onReset).toHaveBeenCalledTimes(1);
    expect(screen.getByText('Рабочее приложение')).toBeInTheDocument();
  });
});
