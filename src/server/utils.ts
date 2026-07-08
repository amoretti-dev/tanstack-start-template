import { createServerFn } from "@tanstack/react-start";
import { getCookie } from "@tanstack/react-start/server";
import z from "zod";

const getCookieValueSchema = z.object({ name: z.string().nonempty() })

export const getCookieValue = createServerFn({ method: "GET" })
    .validator(getCookieValueSchema)
    .handler(async ({ data }) => {
        const { name } = data;
        const value = getCookie(name);
        console.log(`Getting cookie ${name}:`, value);
        return { name, value: value || null };
    });