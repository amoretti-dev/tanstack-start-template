import { createServerFn } from "@tanstack/react-start";
import z from "zod";

export const getRuntimeVar = createServerFn({ method: 'GET' })
    .validator((p) =>
        z.object({
            key: z.string()
        }).parse(p)
    )
    .handler(({ data }) => {
        // notice `process.env` on the server, and no public prefix
        return process.env[data.key];
    })

export const getEnv = (key: string): string | undefined => {
    return import.meta.env[key];
}

export const getSafeEnv = (key: string): string => {
    return import.meta.env[key] ?? "";
}

export const getNumberEnv = (key: string, type: "int" | "float" = "int"): number | undefined => {
    const envVar = import.meta.env[key];
    const parsedVar = type == "int" ? Number.parseInt(envVar) : Number.parseFloat(envVar);
    return Number.isNaN(parsedVar) ? undefined : parsedVar
}

const BOOL_VALUES = ["true", "t", "si", "s", "y", "yes", "1", "vero", "v"];

export const getBoolEnv = (key: string): boolean => {
    return BOOL_VALUES.includes(getSafeEnv(key).toLocaleLowerCase());
}

export const getListEnv = (key: string, separator: string = ","): string[] => {
    const envVar = getSafeEnv(key);
    const values = envVar.split(separator);
    return values;
}