import React from 'react';
import { render, screen } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import '@testing-library/jest-dom';
import Header from './Header';


// Wrapper to provide Router context since Header uses Link
const renderWithRouter = (ui) => {
  return render(ui, { wrapper: BrowserRouter });
};

describe('Header Component', () => {
  
  it('renders the default title and subtitle', () => {
    renderWithRouter(<Header />);
    
    // Using getByRole (Requirement 1)
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(/Content Studio/i);
    
    // Using getByText (Requirement 2)
    expect(screen.getByText(/Manage and view your creations/i)).toBeInTheDocument();
  });

  it('renders a custom title when passed as a prop', () => {
    renderWithRouter(<Header title="My Custom Studio" />);
    
    expect(screen.getByText(/My Custom Studio/i)).toBeInTheDocument();
  });

  it('renders the NEW POST link with correct text', () => {
    renderWithRouter(<Header />);
    
    // Using getByRole for the link/button
    const link = screen.getByRole('link', { name: /NEW POST/i });
    expect(link).toBeInTheDocument();
    expect(link).toHaveAttribute('href', '/create');
  });

  it('shows the correct subtitle when passed as a prop', () => {
    renderWithRouter(<Header subtitle="Customize your profile here" />);
    
    // Using toBeInTheDocument (Requirement 3: use at least one jest-dom matcher)
    expect(screen.getByText(/Customize your profile here/i)).toBeInTheDocument();
  });

});
