import { render, screen } from '@testing-library/react';
import App from './App';

test('renders KAON Professional link', () => {
  render(<App />);
  const linkElement = screen.getAllByText(/KAON Professional/i);
  expect(linkElement.length).toBeGreaterThan(0);
});
