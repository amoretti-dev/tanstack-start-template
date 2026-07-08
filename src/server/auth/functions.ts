// src/server/auth/functions.ts
import { createServerFn } from '@tanstack/react-start'
import { createId } from '../db/utils'
import { z } from 'zod'
import { hashPassword, verifyPassword } from './password'
import { clearSessionCookie, useAppSession } from './session'
import { ACCESS_LEVELS, AccessLevelType } from './constants'
import { authMiddleware } from './middleware'
import { logMiddleware } from '../log/middleware'
import { db } from '../db/db'
import { jsonArrayFrom } from 'kysely/helpers/mssql'

const credentialsSchema = z.object({
    email: z.email(),
    password: z.string().min(8),
})

const updateAccessSchema = z.object({
    userId: z.string(),
    accessLevel: z.enum(ACCESS_LEVELS), // "FULL" | "SELECTIVE"
})

// --- Aggiornamento livello di accesso ---
export const updateUserAccessFn = createServerFn({ method: 'POST' })
    .middleware([logMiddleware, authMiddleware])
    .validator(updateAccessSchema)
    .handler(async ({ data }) => {
        const updated = await db
            .updateTable('Users')
            .set({
                accessLevel: data.accessLevel,
                updatedAt: new Date(),
            })
            .where('id', '=', data.userId)
            .output(['inserted.id', 'inserted.email', 'inserted.accessLevel'])
            .executeTakeFirstOrThrow()

        return updated
    })

// --- Registrazione ---
export const registerFn = createServerFn({ method: 'POST' })
    .middleware([logMiddleware])
    .validator(credentialsSchema.extend({ name: z.string().optional() }))
    .handler(async ({ data }) => {
        const existing = await db
            .selectFrom('Users')
            .select('id')
            .where('email', '=', data.email)
            .executeTakeFirst()

        if (existing) {
            return { error: 'Un utente con questa email esiste già' as const }
        }

        const passwordHash = await hashPassword(data.password)
        const now = new Date()

        const user = await db
            .insertInto('Users')
            .values({
                id: createId(),
                email: data.email,
                name: data.name ?? null,
                passwordHash,
                provider: 'LOCAL',
                isActive: true,
                accessLevel: 'SELECTIVE',
                createdAt: now,
                updatedAt: now,
            })
            .output(['inserted.id'])
            .executeTakeFirstOrThrow()

        const session = await useAppSession()
        await session.update({ userId: user.id })

        return { success: true as const }
    })

// --- Login locale ---
export const loginFn = createServerFn({ method: 'POST' })
    // .middleware([logMiddleware])
    .validator(credentialsSchema)
    .handler(async ({ data }) => {
        const user = await db
            .selectFrom('Users')
            .select(['id', 'passwordHash', 'isActive'])
            .where('email', '=', data.email)
            .executeTakeFirst()

        // Nota: se l'utente esiste solo via SSO, passwordHash è null
        if (!user || !user.passwordHash || !user.isActive) {
            return { error: 'Credenziali non valide' as const }
        }

        const valid = await verifyPassword(user.passwordHash, data.password)
        if (!valid) {
            return { error: 'Credenziali non valide' as const }
        }
        const session = await useAppSession()
        await session.update({ userId: user.id })

        return { success: true as const }
    })

// --- Logout ---
export const logoutFn = createServerFn({ method: 'POST' })
    .middleware([logMiddleware])
    .handler(async () => {
        const session = await useAppSession()
        await session.clear()
        clearSessionCookie()
        return { success: true as const }
    })

// --- Utente corrente (con permessi sui report) ---
export const getCurrentUserFn = createServerFn({ method: 'GET' })
    .middleware([logMiddleware])
    .handler(async () => {
        const session = await useAppSession()
        const userId = session.data.userId
        console.log('current userid: ', userId);
        if (!userId) return null

        const user = await db
            .selectFrom('Users as u')
            .select(['u.id', 'u.email', 'u.name', 'u.accessLevel', 'u.isActive'])
            .select((eb) => [
                jsonArrayFrom(
                    eb.selectFrom('ReportPermissions as rp')
                        .whereRef('rp.userId', '=', 'u.id')
                        .leftJoin("Reports as r", "r.id", "rp.reportId")
                        .select(['r.key', 'r.name'])
                        .orderBy('r.name')
                        .offset(0)
                ).as('reportPermissions')
            ])
            .where('u.id', '=', userId)
            .executeTakeFirst()

        // const user = await prisma.user.findUnique({
        //     where: { id: userId },
        //     select: {
        //         id: true,
        //         email: true,
        //         name: true,
        //         accessLevel: true,
        //         isActive: true,
        //         reportPermissions: {
        //             select: { report: { select: { key: true, name: true } } },
        //         },
        //     },
        // })

        if (!user || !user.isActive) return null

        return {
            id: user.id,
            email: user.email,
            name: user.name,
            accessLevel: user.accessLevel as AccessLevelType,
            allowedReportKeys: user.reportPermissions.map((p) => p.key),
        }
    })