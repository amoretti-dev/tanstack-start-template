import type { AccessLevelType } from './constants'

// src/server/auth/permissions.ts
export type CurrentUser = {
    id: string
    email: string
    name: string | null
    accessLevel: AccessLevelType
    allowedReportKeys: string[]
}

export function canViewReport(user: CurrentUser, reportKey: string) {
    return user.accessLevel === 'FULL' || user.allowedReportKeys.includes(reportKey)
}