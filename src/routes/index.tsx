import { createRoute } from '@tanstack/react-router';

import { Route as rootRoute } from './__root';

export function HomePage() {
  return null;
}

export const Route = createRoute({
  component: HomePage,
  getParentRoute: () => rootRoute,
  path: '/',
});
