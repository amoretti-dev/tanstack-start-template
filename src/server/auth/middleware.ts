// src/server/auth/middleware.ts
import { createMiddleware } from '@tanstack/react-start'
import { redirect } from '@tanstack/react-router'
import { getCurrentUserFn } from './functions'

export const authMiddleware = createMiddleware({ type: 'function' }).server(
    async ({ next }) => {
        const user = await getCurrentUserFn()
        if (!user) {
            throw redirect({ to: '/login' })
        }
        return next({ context: { user } })
    },
)

// Esempio di uso su una server function di dominio:
//
// export const getReportDataFn = createServerFn({ method: 'GET' })
//   .middleware([authMiddleware])
//   .validator((data: { reportKey: string }) => data)
//   .handler(async ({ data, context }) => {
//     const { user } = context
//     if (
//       user.accessLevel !== 'FULL' &&
//       !user.allowedReportKeys.includes(data.reportKey)
//     ) {
//       throw new Error('Non autorizzato')
//     }
//     return db.reports.getData(data.reportKey)
//   })