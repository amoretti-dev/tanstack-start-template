// src/server/auth/constants.ts

export const AUTH_PROVIDERS = ['LOCAL', 'GOOGLE', 'MICROSOFT'] as const
export type AuthProviderType = (typeof AUTH_PROVIDERS)[number]

export const ACCESS_LEVELS = ['FULL', 'SELECTIVE'] as const
export type AccessLevelType = (typeof ACCESS_LEVELS)[number]