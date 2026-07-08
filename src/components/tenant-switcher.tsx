"use client";

import * as React from "react";

import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuGroup,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuShortcut,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useIsMobile } from "@/hooks/use-mobile";
import { sidebarMenuButtonVariants } from "@/components/ui/sidebar";
import { cn } from "@/lib/utils";
import { Show } from "@/components/ui/show";
import { Check, ChevronsUpDown, Plus } from "lucide-react";
import { Tenant } from "@/models/tenant";
import { DynamicIcon } from "./ui/dynamic-icon";
import { useAppTenants } from "@/hooks/useTenants";

type TenantSwitcherProps = {
    canAdd?: boolean;
    tenants: Tenant[];
};

export function TeamSwitcher({ canAdd = false, tenants }: TenantSwitcherProps) {
    const sidebarStyle = sidebarMenuButtonVariants({ size: "lg", variant: "outline" });
    const isMobile = useIsMobile();
    const { changeTenant, currentTenant } = useAppTenants({ tenants })

    return (
        <DropdownMenu>
            <DropdownMenuTrigger
                className={cn(
                    sidebarStyle,
                    "data-[state=open]:bg-sidebar-accent data-[state=open]:text-sidebar-accent-foreground",
                    "border-sidebar-primary border-2"
                )}
            >
                <div className="flex aspect-square size-8 items-center justify-center rounded-lg">
                    <DynamicIcon
                        icon={currentTenant.icon}
                        img={currentTenant.img}
                        className={cn(
                            currentTenant.icon ? "size-4" : "w-4 object-cover"
                        )} />
                </div>
                <div className="grid flex-1 text-left text-sm leading-tight">
                    <span className="truncate font-medium">{currentTenant.name}</span>
                    <span className="truncate text-xs">{currentTenant.description}</span>
                </div>
                <ChevronsUpDown className="ml-auto" />
            </DropdownMenuTrigger>
            <DropdownMenuContent
                className="w-(--radix-dropdown-menu-trigger-width) min-w-56 rounded-lg"
                align="start"
                side={isMobile ? "bottom" : "right"}
                sideOffset={4}
            >
                <DropdownMenuGroup className="flex flex-col gap-1">
                    <DropdownMenuLabel className="text-muted-foreground text-xs">
                        Tenants
                    </DropdownMenuLabel>
                    {tenants.map((t) => (
                        <DropdownMenuItem
                            key={t.name}
                            onClick={() => changeTenant(t.id)}
                            className={cn(
                                "gap-2 p-2 focus:bg-sidebar-primary-foreground",
                                currentTenant.id == t.id ? "bg-sidebar-primary-foreground text-sidebar-primary" : ""
                            )}
                        >
                            <div className="flex size-6 items-center justify-center rounded-md border">
                                <DynamicIcon
                                    icon={currentTenant.icon}
                                    img={currentTenant.img}
                                    className={cn(
                                        currentTenant.icon ? "size-3.5 shrink-0" : "w-3.5 object-cover"
                                    )} />
                            </div>
                            <span>{t.name}</span>
                            {currentTenant.id == t.id && (
                                <DropdownMenuShortcut>
                                    <Check className="text-sidebar-primary" />
                                </DropdownMenuShortcut>
                            )}
                        </DropdownMenuItem>
                    ))}
                    <Show when={canAdd}>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem className="gap-2 p-2">
                            <div className="flex size-6 items-center justify-center rounded-md border bg-transparent">
                                <Plus className="size-4" />
                            </div>
                            <div className="text-muted-foreground font-medium">Add team</div>
                        </DropdownMenuItem>
                    </Show>
                </DropdownMenuGroup>
            </DropdownMenuContent>
        </DropdownMenu>
    );
}
