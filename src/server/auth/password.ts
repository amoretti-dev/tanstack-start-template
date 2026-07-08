// src/server/auth/password.ts
import { hash, verify } from 'argon2'

export async function hashPassword(plain: string) {
  return hash(plain, { type: 2 /* argon2id */ })
}

export async function verifyPassword(hashValue: string, plain: string) {
  try {
    return await verify(hashValue, plain)
  } catch {
    return false
  }
}