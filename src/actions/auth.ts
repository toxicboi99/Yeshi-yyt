"use server";

import { redirect } from "next/navigation";
import {
  adminCredentialsConfigured,
  clearAdminSession,
  createAdminSession,
  isValidAdminCredentials,
} from "@/lib/auth";

export async function loginAction(formData: FormData) {
  const username = String(formData.get("username") ?? "").trim();
  const password = String(formData.get("password") ?? "");

  if (!adminCredentialsConfigured()) {
    redirect("/admin/login?status=missing-auth-env");
  }

  if (!isValidAdminCredentials(username, password)) {
    redirect("/admin/login?status=invalid-credentials");
  }

  await createAdminSession(username);
  redirect("/admin?status=signed-in");
}

export async function logoutAction() {
  await clearAdminSession();
  redirect("/admin/login?status=signed-out");
}
