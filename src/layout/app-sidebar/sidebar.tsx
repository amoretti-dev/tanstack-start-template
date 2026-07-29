"use client";

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarRail,
  useSidebar,
} from "@/components/ui/sidebar";
import { cn } from "@/lib/utils";
import { TeamSwitcher } from "@/components/tenant-switcher";
import { TENANTS } from "@/data/tenants";
import { SidebarLink } from "./nav-main";
import { APP_ROUTES } from "@/data/routes";
import { getBoolEnv } from "@/utils/env-helper";
import { DynamicIcon } from "@/components/ui/dynamic-icon";
import { Atom } from "lucide-react";
import { Link, useRouteContext } from "@tanstack/react-router";
import { NavUser } from "./nav-user";

export function AppSidebar() {
  const { state } = useSidebar();
  const isCollapsed = state === "collapsed";
  const useTenants = getBoolEnv("VITE_USE_TENANTS");
  const { auth } = useRouteContext({ from: "/_authenticated" });
  const { user } = auth;

  return (
    <Sidebar
      variant="inset"
      collapsible="icon"
      className={cn(isCollapsed && "items-center", "pippo")}
    >
      <SidebarHeader
        className={cn(
          "flex md:pt-3.5",
          isCollapsed
            ? "flex-row items-center justify-between gap-y-4 md:flex-col "
            : "flex-row items-center justify-between",
        )}
      >
        {!useTenants && (
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton className="w-full" asChild>
                <Link to="/home">
                  <DynamicIcon icon={Atom} />
                  <span className="truncate font-medium">Acme INC.</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        )}
        {useTenants && <TeamSwitcher tenants={TENANTS} />}
      </SidebarHeader>
      <SidebarContent className={cn("gap-4 px-2 py-4")}>
        <SidebarGroup>
          {APP_ROUTES.map((item) => (
            <SidebarLink key={item.id} item={item} />
          ))}
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter className="px-2">
        {user && (
          <NavUser
            email={user.email}
            id={user.id}
            name={user.name ?? undefined}
          />
        )}
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  );
}
