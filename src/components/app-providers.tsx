import { PropsWithChildren } from "react";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Toaster } from "@/components/ui/sonner";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ThemeProvider, useTheme } from "next-themes";
import { getSafeEnv } from "@/utils/env-helper";
import { Theme } from "@/models/theme";

type AppProvidersProps = {
    queryClient: QueryClient
}

export function AppProviders({ children, queryClient }: PropsWithChildren<AppProvidersProps>) {
    const { theme } = useTheme();
    const storageKey = getSafeEnv("VITE_THEME_STORAGE_KEY")
    return (
        <ThemeProvider storageKey={storageKey}>
            <QueryClientProvider client={queryClient}>
                <TooltipProvider>
                    {children}
                    <Toaster richColors theme={theme as Theme} />
                </TooltipProvider>
            </QueryClientProvider>
        </ThemeProvider>
    )
}