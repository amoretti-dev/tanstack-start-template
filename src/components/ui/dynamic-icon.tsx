import { cn } from "@/lib/utils";
import type { LucideIcon } from "lucide-react"

export type DynamicIconProps = {
    icon?: LucideIcon;
    img?: string;
    className?: string;
}

export function DynamicIcon({ icon: Icon, img, className }: DynamicIconProps) {
    if (Icon) return <Icon className={cn(className)} />

    if (img) return <img src={img} className={cn(className)} />

    return undefined;
}