import { render, screen } from '@testing-library/react';
import App from './App';

test('renders Netflix logo', () => {
  render(<App />);
  const logo = screen.getByAltText(/netflix/i);
  expect(logo).toBeInTheDocument();
});
