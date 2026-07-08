import { LucideIcon } from "lucide-react";

export type Notification = {
    id: string;
    avatar: string;
    fallback: string;
    title: string;
    description?: string;
    icon?: LucideIcon;
    time: string;
    readAt?: string;
    archived: boolean;
};