import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { HomePage } from '@/components/home-page';

describe('home page', () => {
  it('says hello world', () => {
    render(<HomePage />);

    expect(
      screen.getByRole('heading', { name: 'Hello World' }),
    ).toBeInTheDocument();
  });
});
