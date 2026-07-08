import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldSeparator,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import z from "zod"
import { useForm } from "@tanstack/react-form"
import Shake, { ShakeStyles, useShake } from "../ui/custom/shake"
import { toast } from "sonner"
import { GalleryVerticalEnd, KeyRound } from "lucide-react"
import { TeamSwitcher } from "@/components/tenant-switcher"
import { TENANTS } from "@/data/tenants"
import { PasswordInput } from "../ui/password-input"
import { useAppTenants } from "@/hooks/useTenants"
import { Show } from "../ui/show"


const loginSchema = z.object({
  email: z.email().nonempty("Email obbligatoria"),
  password: z.string().nonempty(),
})

type LoginFormValues = z.infer<typeof loginSchema>;

type LoginFormProps = {
  onLogin: (data: LoginFormValues) => void;
  loginStatus: "error" | "idle" | "pending" | "success"
}

export function LoginForm({
  className,
  loginStatus,
  onLogin,
  ...props
}: React.ComponentProps<"div"> & LoginFormProps) {
  const form = useForm({
    defaultValues: {
      email: 'andrea.moretti@objectway.com',
      password: 'Admin07!',
    },
    validators: {
      onSubmit: loginSchema,
    },
    onSubmit: ({ value, formApi }) => {
      if (formApi.state.isFormValid) {
        onLogin(value);
      }
    },
  })
  const { tenantsEnabled } = useAppTenants({ tenants: TENANTS });
  return (
    <div className={cn("flex flex-col gap-6", className)} {...props}>
      <Card className="overflow-hidden p-0">
        <CardContent className="grid p-0 md:grid-cols-2">
          <form className="p-6 md:p-8"
            onSubmit={(e) => {
              e.preventDefault()
              form.handleSubmit()
            }}
          >
            <CardHeader className="space-y-1 text-center mb-2 mt-4 p-0">
              <Show when={!tenantsEnabled}>
                <div className="flex flex-col items-center gap-2 text-center">
                  <div className="flex size-8 items-center justify-center rounded-md">
                    <img src="/logo.png" className="size-10 object-contain" />
                  </div>
                  <span className="sr-only">Banca Patrimoni</span>
                  <h1 className="text-xl font-bold">ANT Dashboard</h1>
                  <FieldDescription>
                    Inserisci le tue credenziali o accedi tramite SSO
                  </FieldDescription>
                </div>
              </Show>
              {tenantsEnabled && <TeamSwitcher tenants={TENANTS} />}
            </CardHeader>
            <FieldGroup>
              <form.Field
                name="email"
                children={(field) => {
                  const isInvalid =
                    field.state.meta.isTouched && !field.state.meta.isValid
                  return (
                    <Field data-invalid={isInvalid}>
                      <FieldLabel htmlFor={field.name}>Email</FieldLabel>
                      <Input
                        id={field.name}
                        name={field.name}
                        value={field.state.value}
                        onBlur={field.handleBlur}
                        onChange={(e) => field.handleChange(e.target.value)}
                        aria-invalid={isInvalid}
                        placeholder="Email"
                        autoComplete="off"
                        type="email"
                      />
                      {isInvalid && (
                        <FieldError errors={field.state.meta.errors} />
                      )}
                    </Field>
                  )
                }}
              />
              <form.Field
                name="password"
                children={(field) => {
                  const isInvalid =
                    field.state.meta.isTouched && !field.state.meta.isValid
                  return (
                    <Field data-invalid={isInvalid}>
                      <FieldLabel htmlFor={field.name}>Password</FieldLabel>

                      <PasswordInput
                        id={field.name}
                        name={field.name}
                        value={field.state.value}
                        onBlur={field.handleBlur}
                        onChange={(e) => field.handleChange(e.target.value)}
                        aria-invalid={isInvalid}
                        placeholder="Password"
                        autoComplete="off"
                      />
                      {isInvalid && (
                        <FieldError errors={field.state.meta.errors} />
                      )}
                    </Field>
                  )
                }}
              />
              <Button
                type="submit"
                className="w-full uppercase"
                disabled={loginStatus === 'pending'}
              >
                {loginStatus === 'pending' ? '...' : "Login"}
              </Button>
              <FieldSeparator className="*:data-[slot=field-separator-content]:bg-card">
                Oppure
              </FieldSeparator>
              <Field className="flex items-center gap-2">
                <Button variant="outline" className="w-full" type="button">
                  <KeyRound className="size-4" />
                  Single sign-on (SSO)
                </Button>
              </Field>
              <FieldDescription className="text-center">
                Non hai un account? Contatta il tuo amministratore
              </FieldDescription>
            </FieldGroup>
          </form>
          <div className="relative hidden bg-muted md:block">
            <div className="absolute inset-0 size-full flex items-center justify-center ">
              <img src="/login-img.png" alt="login-image" className=" object-cover dark:brightness-[0.2] dark:grayscale" />
            </div>
          </div>
        </CardContent>
      </Card>
      <FieldDescription className="px-6 text-center">
        Cliccando continua, accetti i nostri <a href="#">Termini di servizio</a>{" "}
        e la <a href="#">Privacy Policy</a>.
      </FieldDescription>
    </div>
  )
}
