import { createFileRoute, Outlet, redirect } from '@tanstack/react-router'
import { LoginPage } from '@/components/auth/page'
import { SidebarInset, SidebarProvider, SidebarTrigger } from '@/components/ui/sidebar'
import { getBoolEnv } from '@/utils/env-helper'
import { AppSidebar } from '@/layout/app-sidebar/sidebar'
import { Separator } from '@/components/ui/separator'
import { NotificationsPopover } from '@/components/notifications-popover'
import { Notification } from '@/models/notification'
import { Breadcrumbs } from '@/components/dynamic-breadcrumb'
import { AlarmPriority } from '@/models/alarms'
import { AllReportsAlarmWidget } from '@/components/alarms/all-reports-widget'
import { getCookie } from '@tanstack/react-start/server'
import { getCookieValue } from '@/server/utils'


const sampleNotifications: Notification[] = [
    {
        id: "1",
        avatar: "/avatars/01.png",
        fallback: "OM",
        title: "New order received.",
        time: "10m ago",
        archived: false,
    },
    {
        id: "2",
        avatar: "/avatars/02.png",
        fallback: "JL",
        title: "Server upgrade completed.",
        time: "1h ago",
        archived: false,

    },
    {
        id: "3",
        avatar: "/avatars/03.png",
        fallback: "HH",
        title: "New user signed up.",
        time: "2h ago",
        archived: false,
    },
];

const sampleAlarms: Record<AlarmPriority, number> = {
    medium: 8,
    low: 3,
    high: 4,
}

const AuthLayout = () => {
    const { sidebarOpen } = Route.useLoaderData()
    return <SidebarProvider defaultOpen={sidebarOpen}>
        <div className="relative flex h-dvh w-full">
            <AppSidebar />
            <SidebarInset className="flex flex-col p-2">
                <SidebarInset>
                    <header className="flex h-16 shrink-0 items-center gap-2 transition-[width,height] ease-linear group-has-data-[collapsible=icon]/sidebar-wrapper:h-12 border-b">
                        <div className="flex items-center gap-2 px-4 flex-1">
                            <SidebarTrigger className="-ml-1" />
                            <Separator
                                orientation="vertical"
                                className="mr-2 data-[orientation=vertical]:h-5 mt-2"
                            />
                            <Breadcrumbs />
                        </div>
                        <NotificationsPopover notifications={sampleNotifications} />
                    </header>
                    <div className="flex flex-1 flex-col gap-4 p-4">
                        <Outlet />
                    </div>
                </SidebarInset>
            </SidebarInset>
        </div>
    </SidebarProvider>
}

export const Route = createFileRoute('/_authenticated')({
    loader: async () => {
        const sidebarOpen = (await getCookieValue({ data: { name: "sidebar_state" } })).value == "true";
        return { sidebarOpen };
    },
    beforeLoad: ({ context, location }) => {
        const skipAuth = getBoolEnv("VITE_SKIP_AUTH_LAYOUT");
        if (skipAuth) {
            console.log('SKIP AUTH ENABLED')
            return;
        }
        if (!context.auth.user) {
            throw redirect({ to: '/login', search: { redirect: location.href } })
        }
    },
    errorComponent: ({ error }) => {
        if (error.message === 'Not authenticated') {
            return <LoginPage />
        }

        throw error
    },
    component: AuthLayout
})
