import { render, screen } from '@testing-library/react';
import App from './App';

test('renders KAON Professional link', () => {
  render(<App />);
  const linkElements = screen.getAllByText(/KAON Professional/i);
  expect(linkElements.length).toBeGreaterThan(0);
});
