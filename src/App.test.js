import { render, screen } from '@testing-library/react';
import App from './App';

test('renders HOME link', () => {
  render(<App />);
  const linkElement = screen.getByText(/HOME/i);
  expect(linkElement).toBeInTheDocument();
});
