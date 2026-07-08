import { Route } from "@/models/route";
import {
    LayoutDashboard,
    Settings2,
} from "lucide-react";
export const APP_ROUTES: Route[] = [
    {
        id: "home",
        title: "Home",
        link: "/dashboard",
        icon: <LayoutDashboard />,
    },
    {
        id: "settings",
        title: "Impostazioni",
        link: "/settings",
        icon: <Settings2 />,
    },
];