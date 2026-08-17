import React from 'react';
import { render, screen } from '@testing-library/react';
import Home from './Home';

describe('Home Component', () => {
  test('renders without crashing', () => {
    render(<Home />);
    // Verify the carousel container is rendered
    const carouselContainer = screen.getByRole('list'); // The ol element
    expect(carouselContainer).toBeInTheDocument();
  });

  test('renders all slide images with correct alt text', () => {
    render(<Home />);

    const firstSlide = screen.getByAltText('First slide');
    expect(firstSlide).toBeInTheDocument();

    const secondSlide = screen.getByAltText('Second slide');
    expect(secondSlide).toBeInTheDocument();

    const thirdSlide = screen.getByAltText('Third slide');
    expect(thirdSlide).toBeInTheDocument();
  });
});
