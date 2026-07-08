import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/_authenticated/settings')({
  component: RouteComponent,
  loader: () => ({ crumb: "Impostazioni" })
})

function RouteComponent() {
  return <div>Hello "/_authenticated/settings"!</div>
}
