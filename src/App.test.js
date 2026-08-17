import { render, screen } from '@testing-library/react';
import App from './App';

test('renders Best Seller link', () => {
  render(<App />);
  const linkElement = screen.getByText(/Best Seller/i);
  expect(linkElement).toBeInTheDocument();
});
