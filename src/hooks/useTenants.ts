import { Tenant } from "@/models/tenant";
import { getBoolEnv, getListEnv } from "@/utils/env-helper";
import { useMemo, useState } from "react";

type UseAppTenantsProps = {
    tenants: Tenant[];
    currentId?: string;
}

export function useAppTenants({ tenants, currentId }: UseAppTenantsProps) {
    const useTenants = getBoolEnv("VITE_USE_TENANTS");
    const [activeId, setActiveId] = useState<string>(currentId ?? tenants[0].id);

    const active = useMemo(() => tenants.find(t => t.id == activeId)!, [activeId]);
    const rolesCanAdd = getListEnv("VITE_ROLES_CAN_ADD_TENANT");

    return {
        currentTenant: active,
        tenantsEnabled  : useTenants,
        changeTenant: setActiveId,
        rolesCanAddTenant: rolesCanAdd
    }
}