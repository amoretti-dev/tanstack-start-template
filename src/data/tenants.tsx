import { Tenant } from "@/models/tenant";

export const TENANTS: Tenant[] = [
  {
    id: "1",
    name: "Acme Inc.",
    img: "/logo.png",
    description: "Tenant principale",
  },
  { id: "2", name: "BPA", img: "/logo.png", description: "Tenant finanziario" },
  {
    id: "3",
    name: "Gamma Tech",
    img: "/logo.png",
    description: "Tenant operativo",
  },
];
