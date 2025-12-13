import React from 'react';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import Home from './Home.jsx';

describe('Home Component', () => {
  
  test('renders the welcome heading and mission statement', () => {
    render(
        <Home />
    );

    // Check for the main header
    const heading = screen.getByText(/Hello, My Name is Jackie/i);
    expect(heading).toBeInTheDocument();

    // Check for the mission statement header
    const mission = screen.getByText(/Mission Statement/i);
    expect(mission).toBeInTheDocument();
  });

  // Test 2: Check if the "About Me" button renders and points to the correct link
  test('renders the About Me button with the correct link', () => {
    render(
        <Home />
    );

    // Find the link by its text
    const aboutLink = screen.getByRole('link', { name: /About Me/i });
    
    expect(aboutLink).toBeInTheDocument();
    expect(aboutLink).toHaveAttribute('href', '/about');
  });

});