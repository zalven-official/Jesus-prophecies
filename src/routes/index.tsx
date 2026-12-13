import { createRoute } from '@tanstack/react-router';

import { HomePage } from '@/components/home-page';

import { Route as rootRoute } from './__root';

export const Route = createRoute({
  component: HomePage,
  getParentRoute: () => rootRoute,
  path: '/',
});
