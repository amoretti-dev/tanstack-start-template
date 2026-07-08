import { DynamicIconProps } from '@/components/ui/dynamic-icon';

export type Tenant = {
    id: string;
    name: string;
    description?: string;
} & DynamicIconProps