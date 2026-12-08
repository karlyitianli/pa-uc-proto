import Link from "next/link";
import type { ElementType, ReactNode } from "react";
import {
  CalendarCheck,
  EnvelopeSimple,
  Files,
  FolderOpen,
  Gavel,
  Money,
  PlusCircle,
  SignOut,
  SquaresFour,
  UserCircle,
} from "@phosphor-icons/react/dist/ssr";
import Logo from "@/components/Logo";

const NAV: { label: string; icon: ElementType; href: string; active?: boolean }[] = [
  { label: "Home", icon: SquaresFour, href: "/dashboard/", active: true },
  { label: "My claim", icon: FolderOpen, href: "#" },
  { label: "Certify weekly benefits", icon: CalendarCheck, href: "#" },
  { label: "File a new claim", icon: PlusCircle, href: "#" },
  { label: "Payments", icon: Money, href: "#" },
  { label: "Messages", icon: EnvelopeSimple, href: "#" },
  { label: "Documents", icon: Files, href: "#" },
  { label: "Determinations & appeals", icon: Gavel, href: "#" },
  { label: "Profile & settings", icon: UserCircle, href: "#" },
];

export default function AppShell({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-screen bg-[#F9FAFB]">
      <aside className="flex w-[256px] shrink-0 flex-col border-r border-[#E4E7EC] bg-white">
        <div className="flex items-center gap-3 px-5 pb-4 pt-6">
          <Logo size={28} />
          <div className="leading-tight">
            <p className="text-[14px] font-semibold text-[#1A1A1A]">Uncomplicate</p>
            <p className="text-[11px] text-[#5C5C5C]">PA Unemployment</p>
          </div>
        </div>

        <nav className="mt-2 flex flex-1 flex-col gap-0.5 px-3">
          {NAV.map(({ label, icon: ItemIcon, href, active }) => (
            <Link
              key={label}
              href={href}
              aria-current={active ? "page" : undefined}
              className={
                active
                  ? "flex items-center gap-3 rounded border border-[#0F7EE8]/20 bg-[#0F7EE8]/10 px-3 py-2 text-[13px] font-medium text-[#0F7EE8]"
                  : "flex items-center gap-3 rounded px-3 py-2 text-[13px] text-[#344054] hover:bg-[#F9FAFB]"
              }
            >
              <ItemIcon size={17} weight={active ? "fill" : "regular"} />
              {label}
            </Link>
          ))}
        </nav>

        <div className="border-t border-[#E4E7EC] px-3 py-3">
          <div className="flex items-center gap-3 px-1">
            <div className="flex size-9 items-center justify-center rounded-full bg-[#0F7EE8]/10 text-[13px] font-semibold text-[#0F7EE8]">
              JM
            </div>
            <div className="min-w-0 flex-1 leading-tight">
              <p className="truncate text-[13px] font-medium text-[#1A1A1A]">Jordan Miller</p>
              <p className="truncate text-[11px] text-[#5C5C5C]">Claim #E-12345678</p>
            </div>
            <Link
              href="/"
              aria-label="Sign out"
              className="flex size-8 items-center justify-center rounded text-[#4A4A4A] hover:bg-[#F9FAFB]"
            >
              <SignOut size={16} />
            </Link>
          </div>
        </div>
      </aside>

      <main className="min-w-0 flex-1">
        <div className="mx-auto max-w-[880px] px-10 py-8">{children}</div>
      </main>
    </div>
  );
}
