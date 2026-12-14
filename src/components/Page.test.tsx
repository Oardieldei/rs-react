import { fireEvent, render, screen } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import Page from './Page';

const mocks = vi.hoisted(() => ({
  mainProps: vi.fn(),
  savedCities: [] as unknown[],
}));

vi.mock('../hooks/useLocalStorage', () => ({
  default: () => [mocks.savedCities, vi.fn()],
}));

vi.mock('../reducer/savedReducer', () => ({
  savedReducer: vi.fn((prev: unknown[], action: unknown) => [...prev, action]),
}));

vi.mock('./Header', () => ({
  default: (props: {
    onSearch: (value: string) => void;
    isFahrenheit: boolean;
    changeFahrenheit: () => void;
    onCrash: () => void;
  }) => (
    <div>
      <button onClick={() => props.onSearch('Minsk')}>Search</button>
      <button onClick={props.changeFahrenheit}>Change units</button>
      <button onClick={props.onCrash}>Crash</button>
      <span>{String(props.isFahrenheit)}</span>
    </div>
  ),
}));

vi.mock('./Main', () => ({
  default: (props: { city: string; tempType: boolean; shouldThrow: boolean }) => {
    mocks.mainProps(props);

    if (props.shouldThrow) {
      throw new Error('Test crash');
    }

    return <div>Main: {props.city}</div>;
  },
}));

vi.mock('./Saves', () => ({
  default: (props: { savedCities: unknown[] }) => <div>Saves: {props.savedCities.length}</div>,
}));

vi.mock('./ErrorScreen', () => ({
  default: ({ resetPage }: { resetPage: () => void }) => (
    <button onClick={resetPage}>Reset error</button>
  ),
}));

describe('Page', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mocks.savedCities = [];
  });

  it('renders main and saves', () => {
    render(<Page />);

    expect(screen.getByText('Main:')).toBeInTheDocument();
    expect(screen.getByText('Saves: 0')).toBeInTheDocument();
  });

  it('updates query when search callback is called', () => {
    render(<Page />);

    fireEvent.click(screen.getByText('Search'));

    expect(screen.getByText('Main: Minsk')).toBeInTheDocument();
  });

  it('changes temperature unit', () => {
    render(<Page />);

    fireEvent.click(screen.getByText('Change units'));

    expect(screen.getByText('true')).toBeInTheDocument();
  });

  it('passes saved cities to Saves', () => {
    mocks.savedCities = [{ id: '1', name: 'Minsk' }];

    render(<Page />);

    expect(screen.getByText('Saves: 1')).toBeInTheDocument();
  });

  it('shows ErrorScreen after crash and resets the error', () => {
    render(<Page />);

    fireEvent.click(screen.getByText('Crash'));

    expect(screen.getByText('Reset error')).toBeInTheDocument();

    fireEvent.click(screen.getByText('Reset error'));

    expect(screen.getByText('Main:')).toBeInTheDocument();
  });
});
