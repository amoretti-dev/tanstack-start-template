import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/_authenticated/home')({
  component: RouteComponent,
  loader: () => ({ crumb: "Home" })
})

function RouteComponent() {

  return (<div>
    Home
  </div>)
}
