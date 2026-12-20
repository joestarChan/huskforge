// src/App.test.js
import { render, screen } from '@testing-library/react';
import App from './App';

test('renders huskforge title', () => {
    render(<App />);
    const titleElement = screen.getByText(/huskforge/i);
    expect(titleElement).toBeInTheDocument();
});
