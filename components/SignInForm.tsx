"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import Link from "next/link";
import { users } from "@/lib/fixtures";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { PasswordInput } from "@/components/ui/password-input";

export default function SignInForm() {
  const router = useRouter();
  const [error, setError] = useState<string | undefined>();
  const [pending, setPending] = useState(false);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setPending(true);
    setError(undefined);

    const data = new FormData(e.currentTarget);
    const username = String(data.get("username") ?? "").trim();
    const password = String(data.get("password") ?? "");

    const user = users.find(
      (u) =>
        u.username.toLowerCase() === username.toLowerCase() &&
        u.password === password
    );

    if (!user) {
      setError("We couldn't match those details. Check your username and password and try again.");
      setPending(false);
      return;
    }

    router.push("/dashboard/");
  }

  return (
    <form onSubmit={onSubmit} className="w-[320px] max-w-full">
      <h1 className="text-[26px] font-medium text-[#1A1A1A] text-center">Sign in</h1>

      <Label htmlFor="username" className="mt-[50px] font-normal text-[16px] text-[#4A4A4A]">
        Username
      </Label>
      <Input id="username" name="username" autoComplete="username" className="mt-2" />

      <Label htmlFor="password" className="mt-[22px] font-normal text-[16px] text-[#4A4A4A]">
        Password
      </Label>
      <PasswordInput id="password" name="password" autoComplete="current-password" className="mt-2" />

      <Label htmlFor="remember" className="mt-4 font-normal text-[15px] text-[#5C5C5C]">
        <Checkbox id="remember" name="remember" defaultChecked className="size-5 rounded" />
        Remember me
      </Label>

      <Button type="submit" disabled={pending} className="mt-[18px] w-full text-[15px]">
        {pending ? "Signing in..." : "Sign in"}
      </Button>

      <p className="mt-4 text-center text-[15px]">
        <a href="#" className="font-medium text-[#0A6FD8] hover:underline">
          Forgot username or password?
        </a>
      </p>


      <Button asChild variant="success" className="mt-4 w-full text-[16px]">
        <Link href="/create-account/">Create account</Link>
      </Button>

      {error ? <p className="mt-4 text-center text-[14px] text-[#B42318]">{error}</p> : null}
    </form>
  );
}
