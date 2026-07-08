import { createServerClient } from "@/lib/supabase/server";
import { createServerFn } from "@tanstack/react-start";

import { z } from "zod";
import { ServerError } from "@/server/error/server-error";
import { Database } from "@/lib/supabase/types";
import { User } from "@supabase/supabase-js";
import { requireSupabaseAuth } from "@/lib/supabase/auth-middleware";

export type AuthContext = {
  user: User;
  profile: Database["public"]["Tables"]["users"]["Row"];
};

export const getUserFn = createServerFn()
  .middleware([requireSupabaseAuth])
  .handler(async () => {
    try {
      const supabase = await createServerClient();
      const { data: user, error } = await supabase.auth.getUser();
      if (error) throw new ServerError(error.message);

      const { data: profile, error: pErr } = await supabase
        .from("users")
        .select("*")
        .eq("id", user.user.id)
        .limit(1)
        .single();
      if (pErr) throw new ServerError(pErr.message);
      return { user: user.user, profile };
    } catch (err: any) {
      throw new ServerError(err.message);
    }
  });

export const signUp = createServerFn()
  .validator(
    z.object({
      email: z.email(),
    }),
  )
  .handler(async ({ data }) => {
    const supabase = await createServerClient();
    const { data: user, error } = await supabase.auth.signInWithOtp({
      email: data.email,
      options: {
        emailRedirectTo: process.env.APP_BASE_URL,
        shouldCreateUser: false,
      },
    });
    if (error) throw new ServerError(error.message, error.code, error.status);

    return user;
  });

export const loginFn = createServerFn()
  .validator(
    z.object({
      email: z.email().nonoptional(),
      password: z.string().nonoptional(),
    }),
  )
  .handler(async ({ data }) => {
    const supabase = await createServerClient();
    const { email, password } = data;
    const { data: user, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });
    if (error) throw new ServerError(error.message);
    return user;
  });

export const verifyLogin = createServerFn()
  .validator(
    z.object({
      token_hash: z.string(),
      type: z.literal(["email"]),
    }),
  )
  .handler(async ({ data }) => {
    const supabase = await createServerClient();
    const { data: user, error } = await supabase.auth.verifyOtp({
      token_hash: data.token_hash,
      type: data.type,
    });
    if (error) throw new ServerError(error.message);
    return user;
  });

export const logoutFn = createServerFn()
  .middleware([requireSupabaseAuth])
  .handler(async () => {
    const supabase = await createServerClient();
    const { error } = await supabase.auth.signOut();

    if (error) throw new ServerError(error.message, error.code, error.status);

    return { success: true };
  });

export const getUserRoles = createServerFn()
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    const supabase = await createServerClient();
  });