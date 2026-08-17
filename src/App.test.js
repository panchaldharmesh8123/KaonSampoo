import { render, screen } from '@testing-library/react';
import App from './App';

test('renders main application without crashing', () => {
  render(<App />);
  const navElements = screen.getAllByText(/KAON Professional/i);
  expect(navElements.length).toBeGreaterThan(0);
});
