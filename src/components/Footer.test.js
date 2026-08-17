import React from 'react';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import Footer from './Footer';

describe('Footer Component', () => {
  test('renders the KAON Professional section', () => {
    render(<Footer />);
    expect(screen.getByText('KAON Professional')).toBeInTheDocument();
    expect(screen.getByText(/From the innovators of the smoothing industry./i)).toBeInTheDocument();
  });

  test('renders the Useful Links section', () => {
    render(<Footer />);
    expect(screen.getByText('Useful Links')).toBeInTheDocument();
    expect(screen.getByText('About').closest('a')).toHaveAttribute('href', '#about');
    expect(screen.getByText('Products').closest('a')).toHaveAttribute('href', '#shop');
  });

  test('renders contact information and social media links', () => {
    render(<Footer />);
    expect(screen.getAllByText('Contact Us')[0]).toBeInTheDocument();
    expect(screen.getByText(/Surya Apartment, Parasnagar/i)).toBeInTheDocument();
    expect(screen.getByText('Follow Us')).toBeInTheDocument();
  });

  test('renders WhatsApp icon and copyright text', () => {
    render(<Footer />);
    expect(screen.getByText(/Copyright ©/i)).toBeInTheDocument();
  });
});
