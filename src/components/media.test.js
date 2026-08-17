import React from 'react';
import { render, screen } from '@testing-library/react';
import Media from './media';

describe('Media component', () => {
  it('renders the media gallery with all images', () => {
    render(<Media />);

    // Check if the gallery container exists by id
    const galleryContainer = document.getElementById('media');
    expect(galleryContainer).toBeInTheDocument();
    expect(galleryContainer).toHaveClass('gallery');

    // Verify the total number of images
    const images = screen.getAllByRole('img');
    expect(images.length).toBe(7);

    // Check specific images by alt text
    expect(screen.getByAltText('Northern Winter')).toBeInTheDocument();

    // There are two "Shining Stars" variants with and without a trailing space
    const shiningStarsImages = screen.getAllByAltText(/Shining Stars/);
    expect(shiningStarsImages.length).toBe(2);

    expect(screen.getByAltText(/A River Flowing/)).toBeInTheDocument();
    expect(screen.getByAltText(/A cloudy Mountain/i)).toBeInTheDocument();
    expect(screen.getByAltText(/A Winter Rainbow/i)).toBeInTheDocument();
    expect(screen.getByAltText(/A Clean Mountain Lake/i)).toBeInTheDocument();
  });
});
