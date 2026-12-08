"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { PasswordInput } from "@/components/ui/password-input";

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
      <p id={`${key}-error`} className="mt-1.5 text-[13px] text-[#B42318]">
        {errors[key]}
      </p>
    ) : null;

  const inputProps = (key: keyof Errors) => ({
    "aria-invalid": Boolean(errors[key]) || undefined,
    "aria-describedby": errors[key] ? `${key}-error` : undefined,
  });

  return (
    <form onSubmit={onSubmit} className="w-[320px] max-w-full" noValidate>
      <h1 className="text-[26px] font-medium text-[#1A1A1A] text-center">Create account</h1>

      <div className="mt-[34px] grid grid-cols-2 gap-3">
        <div>
          <Label htmlFor="firstName" className="font-normal text-[16px] text-[#4A4A4A]">
            First name
          </Label>
          <Input
            id="firstName"
            name="firstName"
            autoComplete="given-name"
            className="mt-2"
            {...inputProps("firstName")}
          />
          {fieldError("firstName")}
        </div>
        <div>
          <Label htmlFor="lastName" className="font-normal text-[16px] text-[#4A4A4A]">
            Last name
          </Label>
          <Input
            id="lastName"
            name="lastName"
            autoComplete="family-name"
            className="mt-2"
            {...inputProps("lastName")}
          />
          {fieldError("lastName")}
        </div>
      </div>

      <Label htmlFor="email" className="mt-[22px] font-normal text-[16px] text-[#4A4A4A]">
        Email
      </Label>
      <Input
        id="email"
        name="email"
        type="email"
        autoComplete="email"
        className="mt-2"
        {...inputProps("email")}
      />
      {fieldError("email")}

      <Label htmlFor="password" className="mt-[22px] font-normal text-[16px] text-[#4A4A4A]">
        Password
      </Label>
      <PasswordInput
        id="password"
        name="password"
        autoComplete="new-password"
        className="mt-2"
        {...inputProps("password")}
      />
      <p id="password-hint" className="mt-1.5 text-[13px] text-[#5C5C5C]">
        At least 8 characters.
      </p>
      {fieldError("password")}

      <Label htmlFor="confirm" className="mt-[22px] font-normal text-[16px] text-[#4A4A4A]">
        Confirm password
      </Label>
      <PasswordInput
        id="confirm"
        name="confirm"
        autoComplete="new-password"
        className="mt-2"
        {...inputProps("confirm")}
      />
      {fieldError("confirm")}

      <Button type="submit" variant="success" disabled={pending} className="mt-[26px] w-full text-[16px]">
        {pending ? "Creating account..." : "Create account"}
      </Button>

      <p className="mt-4 text-center text-[15px] text-[#5C5C5C]">
        Already have an account?{" "}
        <Link href="/" className="font-medium text-[#0A6FD8] hover:underline">
          Sign in
        </Link>
      </p>
    </form>
  );
}
