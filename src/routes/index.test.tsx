import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { HomePage } from './index';

describe('home page', () => {
  it('keeps the home page empty', () => {
    const { container } = render(<HomePage />);

    expect(container).toBeEmptyDOMElement();
  });
});
