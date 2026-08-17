import React from 'react';
import { render, screen } from '@testing-library/react';
import AboutUs from './aboutus';

describe('AboutUs Component', () => {
  test('renders without crashing', () => {
    const { container } = render(<AboutUs />);
    expect(container.firstChild).toBeInTheDocument();
  });

  test('renders KAON Professional heading', () => {
    render(<AboutUs />);
    const heading = screen.getByRole('heading', { name: /KAON/i });
    expect(heading).toBeInTheDocument();
  });

  test('renders "Read More" button', () => {
    render(<AboutUs />);
    const readMoreButton = screen.getByRole('button', { name: /Read More/i });
    expect(readMoreButton).toBeInTheDocument();
  });
});
