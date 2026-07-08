// src/server/auth/sso.ts
import { createServerFn } from '@tanstack/react-start'

export type SsoProviderConfig = {
    clientId: string
    clientSecret: string
    redirectUri: string
}

// Popolerai questo oggetto quando saprai quali provider servono
export const ssoProviders: Record<string, SsoProviderConfig> = {
    // google: {
    //   clientId: process.env.GOOGLE_CLIENT_ID!,
    //   clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
    //   redirectUri: `${process.env.APP_URL}/api/auth/sso/google/callback`,
    // },
}

// Stub: da implementare quando avrai il provider (redirect a authorization URL)
export const initiateSsoFn = createServerFn({ method: 'POST' })
    .validator((data: { provider: string }) => data)
    .handler(async ({ data }) => {
        const config = ssoProviders[data.provider]
        if (!config) {
            throw new Error(`Provider SSO "${data.provider}" non configurato`)
        }
        // TODO: costruire authorization URL e fare redirect
        throw new Error('SSO non ancora implementato')
    })

// Stub: gestirà il callback, cercherà/creerà l'utente per (provider, providerId)
// e chiamerà session.update({ userId }) come in functions.ts