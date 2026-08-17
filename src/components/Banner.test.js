import React from 'react';
import { render, screen } from '@testing-library/react';
import Banner from './Banner';

describe('Banner component', () => {
  it('renders Cyber Monday Sale and Black Friday Sale images', () => {
    render(<Banner />);

    const cyberMondayImg = screen.getByAltText('Cyber Monday Sale');
    expect(cyberMondayImg).toBeInTheDocument();

    const blackFridayImg = screen.getByAltText('Black Friday Sale');
    expect(blackFridayImg).toBeInTheDocument();
  });
});
