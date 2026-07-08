import { createRouter } from '@tanstack/react-router'
import { routeTree } from './routeTree.gen'
import { DefaultCatchBoundary } from './components/default-catch-boundary'
import { NotFound } from './components/not-found'
import { QueryClient } from '@tanstack/react-query'
import { CurrentUser } from './server/auth/permissions'

export type RouterContext = {
  queryClient: QueryClient;
  auth: {
    user: CurrentUser | null
  }
}

export function getRouter() {
  const queryClient = new QueryClient();
  const router = createRouter({
    routeTree,
    context: {
      queryClient,
      auth: { user: null }, // valore di default, sovrascritto dal root beforeLoad
    } satisfies RouterContext,
    defaultPreload: 'intent',
    defaultErrorComponent: DefaultCatchBoundary,
    defaultNotFoundComponent: () => <NotFound />,
    scrollRestoration: true,
  })

  return router
}

declare module '@tanstack/react-router' {
  interface Register {
    router: ReturnType<typeof getRouter>
  }
}
