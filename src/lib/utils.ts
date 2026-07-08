import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function getInitials(name: string): string {
  const parts = name
    .trim()
    .split(/\s+/)
    .filter(Boolean);

  if (parts.length === 0) return "";

  // Nome composto → prima lettera del primo e dell'ultimo
  if (parts.length > 1) {
    return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
  }

  // Nome singolo → prime due lettere
  return parts[0].slice(0, 2).toUpperCase();
}

export const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));