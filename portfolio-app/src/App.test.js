import { render, screen, within } from '@testing-library/react';
import App from './App';

test('renders navigation links', () => {
  render(<App />);
  const nav = screen.getByRole('navigation');
  expect(within(nav).getByRole('link', { name: 'Home' })).toBeInTheDocument();
  expect(within(nav).getByRole('link', { name: 'Projects' })).toBeInTheDocument();
  expect(within(nav).getByRole('link', { name: 'Contact' })).toBeInTheDocument();
});
