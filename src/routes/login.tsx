import { createFileRoute, redirect } from '@tanstack/react-router'
import { LoginPage } from '@/components/auth/page'
import z from 'zod'

const loginPageSearchSchema = z.object({
  redirect: z.string().optional()
})

export const Route = createFileRoute('/login')({
  component: LoginComp,
  validateSearch: loginPageSearchSchema,
  beforeLoad: ({ context }) => {
    if (context.auth.user) {
      throw redirect({
        to: "/home"
      })
    }
  },
})

function LoginComp() {
  return <LoginPage />
}
