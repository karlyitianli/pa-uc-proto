"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import Link from "next/link";
import { users } from "@/lib/fixtures";

const inputCls =
  "h-10 w-full rounded border border-[#D0D5DD] bg-white px-3 text-[15px] text-[#1A1A1A] outline-none focus:border-[#0F7EE8] focus:ring-2 focus:ring-[#0F7EE8]/20";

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

      <label htmlFor="username" className="mt-[50px] block text-[16px] text-[#4A4A4A]">
        Username
      </label>
      <input id="username" name="username" autoComplete="username" className={`${inputCls} mt-2`} />

      <label htmlFor="password" className="mt-[22px] block text-[16px] text-[#4A4A4A]">
        Password
      </label>
      <input id="password" name="password" type="password" autoComplete="current-password" className={`${inputCls} mt-2`} />

      <label className="mt-4 flex items-center gap-3 text-[15px] text-[#5C5C5C]">
        <input
          type="checkbox"
          name="remember"
          defaultChecked
          className="h-5 w-5 rounded border border-[#D0D5DD] accent-[#0F7EE8]"
        />
        Remember me
      </label>

      <button
        type="submit"
        disabled={pending}
        className="mt-[18px] h-10 w-full rounded bg-[#0F7EE8] text-[15px] font-medium text-white transition-colors hover:bg-[#0b6dc9] disabled:opacity-60"
      >
        {pending ? "Signing in..." : "Sign in"}
      </button>

      <p className="mt-4 text-center text-[15px]">
        <a href="#" className="font-medium text-[#0A6FD8] hover:underline">
          Forgot username or password?
        </a>
      </p>

      <hr className="mt-4 border-[#E4E7EC]" />

      <Link
        href="/create-account/"
        className="mt-4 flex h-10 w-full items-center justify-center rounded bg-[#2A9D63] text-[16px] font-medium text-white transition-colors hover:bg-[#238a56]"
      >
        Create account
      </Link>

      {error ? <p className="mt-4 text-center text-[14px] text-[#B42318]">{error}</p> : null}
    </form>
  );
}
