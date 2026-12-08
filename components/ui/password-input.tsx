"use client";

import * as React from "react";
import { Eye, EyeSlash } from "@phosphor-icons/react";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

function PasswordInput({ className, ...props }: React.ComponentProps<"input">) {
  const [visible, setVisible] = React.useState(false);

  return (
    <div className="relative">
      <Input
        type={visible ? "text" : "password"}
        className={cn("block pr-11", className)}
        {...props}
      />
      <button
        type="button"
        onClick={() => setVisible((v) => !v)}
        aria-label={visible ? "Hide password" : "Show password"}
        className="absolute right-1.5 bottom-0 flex h-6 w-8 items-center justify-center rounded text-[#5C5C5C] transition-colors outline-none hover:text-[#1A1A1A] focus-visible:text-[#0F7EE8]"
      >
        {visible ? <EyeSlash size={20} weight="regular" /> : <Eye size={20} weight="regular" />}
      </button>
    </div>
  );
}

export { PasswordInput };
