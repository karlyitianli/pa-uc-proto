"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";

const inputCls =
  "h-10 w-full rounded border border-[#D0D5DD] bg-white px-3 text-[15px] text-[#1A1A1A] outline-none focus:border-[#0F7EE8] focus:ring-2 focus:ring-[#0F7EE8]/20";

type Errors = Partial<Record<"firstName" | "lastName" | "email" | "password" | "confirm", string>>;

export default function CreateAccountForm() {
  const router = useRouter();
  const [errors, setErrors] = useState<Errors>({});
  const [pending, setPending] = useState(false);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const data = new FormData(e.currentTarget);
    const firstName = String(data.get("firstName") ?? "").trim();
    const lastName = String(data.get("lastName") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const password = String(data.get("password") ?? "");
    const confirm = String(data.get("confirm") ?? "");

    const next: Errors = {};
    if (!firstName) next.firstName = "Enter your first name.";
    if (!lastName) next.lastName = "Enter your last name.";
    if (!email.includes("@")) next.email = "Enter a valid email address.";
    if (password.length < 8) next.password = "Passwords are at least 8 characters.";
    if (confirm !== password) next.confirm = "Passwords don't match.";

    if (Object.keys(next).length > 0) {
      setErrors(next);
      return;
    }

    setPending(true);
    setErrors({});
    // Dummy auth in the prototype: no account is really created.
    await new Promise((r) => setTimeout(r, 400));
    router.push("/dashboard/");
  }

  const fieldError = (key: keyof Errors) =>
    errors[key] ? (
      <p className="mt-1.5 text-[13px] text-[#B42318]">{errors[key]}</p>
    ) : null;

  return (
    <form onSubmit={onSubmit} className="w-[320px] max-w-full" noValidate>
      <h1 className="text-[26px] font-medium text-[#1A1A1A] text-center">Create account</h1>

      <div className="mt-[34px] grid grid-cols-2 gap-3">
        <div>
          <label htmlFor="firstName" className="block text-[16px] text-[#4A4A4A]">
            First name
          </label>
          <input
            id="firstName"
            name="firstName"
            autoComplete="given-name"
            className={`${inputCls} mt-2`}
          />
          {fieldError("firstName")}
        </div>
        <div>
          <label htmlFor="lastName" className="block text-[16px] text-[#4A4A4A]">
            Last name
          </label>
          <input
            id="lastName"
            name="lastName"
            autoComplete="family-name"
            className={`${inputCls} mt-2`}
          />
          {fieldError("lastName")}
        </div>
      </div>

      <label htmlFor="email" className="mt-[22px] block text-[16px] text-[#4A4A4A]">
        Email
      </label>
      <input
        id="email"
        name="email"
        type="email"
        autoComplete="email"
        className={`${inputCls} mt-2`}
      />
      {fieldError("email")}

      <label htmlFor="password" className="mt-[22px] block text-[16px] text-[#4A4A4A]">
        Password
      </label>
      <input
        id="password"
        name="password"
        type="password"
        autoComplete="new-password"
        className={`${inputCls} mt-2`}
      />
      <p className="mt-1.5 text-[13px] text-[#5C5C5C]">At least 8 characters.</p>
      {fieldError("password")}

      <label htmlFor="confirm" className="mt-[22px] block text-[16px] text-[#4A4A4A]">
        Confirm password
      </label>
      <input
        id="confirm"
        name="confirm"
        type="password"
        autoComplete="new-password"
        className={`${inputCls} mt-2`}
      />
      {fieldError("confirm")}

      <button
        type="submit"
        disabled={pending}
        className="mt-[26px] h-10 w-full rounded bg-[#2A9D63] text-[16px] font-medium text-white transition-colors hover:bg-[#238a56] disabled:opacity-60"
      >
        {pending ? "Creating account..." : "Create account"}
      </button>

      <p className="mt-4 text-center text-[15px] text-[#5C5C5C]">
        Already have an account?{" "}
        <Link href="/" className="font-medium text-[#0A6FD8] hover:underline">
          Sign in
        </Link>
      </p>
    </form>
  );
}
