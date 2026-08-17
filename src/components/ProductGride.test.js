import React from 'react';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import ProductGride from './ProductGride';

describe('ProductGride Component', () => {
  test('renders without crashing', () => {
    render(<ProductGride />);

    // Check main headings
    expect(screen.getByText('Best Seller')).toBeInTheDocument();
    expect(screen.getByText('Browse the collection of our new products.')).toBeInTheDocument();
  });

  test('renders all 12 product items', () => {
    render(<ProductGride />);

    // There should be exactly 12 'Buy Now' buttons
    const buyNowButtons = screen.getAllByText('Buy Now');
    expect(buyNowButtons).toHaveLength(12);
  });

  test('renders specific products correctly', () => {
    render(<ProductGride />);

    // Check for some specific products
    expect(screen.getByText('Keratin bote-x keratin')).toBeInTheDocument();
    expect(screen.getAllByText(/Clarifying shampoo/i).length).toBeGreaterThan(0);
    expect(screen.getByText('CYSTEINE hair treatment')).toBeInTheDocument();
    expect(screen.getByText('BLUETOX hair repair treatment')).toBeInTheDocument();
    expect(screen.getByText('Argan hair Mask')).toBeInTheDocument();
  });
});
