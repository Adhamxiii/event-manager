"use client";

import { AuthView } from "@neondatabase/auth/react";

export function AuthViewClient({ path }: { path: string }) {
  return <AuthView path={path} />;
}
