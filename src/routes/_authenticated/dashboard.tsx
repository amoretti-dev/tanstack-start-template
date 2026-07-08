import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/_authenticated/dashboard')({
  component: RouteComponent,
  loader: () => ({ crumb: "Dashboard" })
})

function RouteComponent() {
  return <div>Hello "/_authenticated/dashboard"!</div>
}
