import { useParams, useRouter, useSearch } from '@tanstack/react-router'
import { useMutation } from '@tanstack/react-query'
import { LoginForm } from './form'
import { toast } from 'sonner'
import { useServerFn } from '@tanstack/react-start'
import { loginFn } from '@/server/auth/functions'

export function LoginPage() {
  const router = useRouter()
  const { redirect } = useSearch({ from: "/login" })
  const loginFunction = useServerFn(loginFn)

  const { mutate: login, status, } = useMutation({
    mutationFn: loginFunction,
    onSuccess: async (ctx) => {
      if (!ctx?.error) {
        await router.invalidate();
        toast.success("Login effettuato con successo")
        router.navigate({ to: redirect ?? '/home' })
        return
      }
    },
  })

  return (
    <div className="flex min-h-svh flex-col items-center justify-center bg-muted p-6 md:p-10">
      <div className="w-full max-w-sm md:max-w-4xl">
        <LoginForm
          onLogin={async (data) => {
            login({ data })
          }}
          loginStatus={status}
        />
      </div>
    </div>
  )
}
