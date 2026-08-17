import React from 'react';
import { render, screen } from '@testing-library/react';
import Content from './content';

describe('Content Component', () => {
  it('should render the input field and subscribe button', () => {
    render(<Content />);

    const inputField = screen.getByPlaceholderText('You email address');
    expect(inputField).toBeInTheDocument();

    const subscribeButton = screen.getByRole('button', { name: /subscribe/i });
    expect(subscribeButton).toBeInTheDocument();
  });
});
