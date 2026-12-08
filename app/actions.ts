"use server";

import { redirect } from "next/navigation";
import { users } from "@/lib/fixtures";

export async function signIn(
  _prev: string | undefined,
  formData: FormData
): Promise<string | undefined> {
  const username = String(formData.get("username") ?? "").trim();
  const password = String(formData.get("password") ?? "");

  const user = users.find(
    (u) =>
      u.username.toLowerCase() === username.toLowerCase() &&
      u.password === password
  );

  if (!user) {
    return "We couldn't match those details. Check your username and password and try again.";
  }

  redirect("/dashboard");
}
