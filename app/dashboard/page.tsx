import Link from "next/link";
import {
  ArrowRight,
  CalendarCheck,
  CheckCircle,
  EnvelopeSimple,
  Money,
  PlusCircle,
} from "@phosphor-icons/react/dist/ssr";
import { Button } from "@/components/ui/button";
import AppShell from "@/components/AppShell";

const QUICK_ACTIONS = [
  { label: "Certify weekly benefits", icon: CalendarCheck },
  { label: "File a new claim", icon: PlusCircle },
  { label: "Check payments", icon: Money },
  { label: "Send a message", icon: EnvelopeSimple },
];

const ACTIVITY = [
  { date: "Dec 7", text: "New message: your determination is ready to view" },
  { date: "Dec 2", text: "Payment of $487.00 deposited to your checking account" },
  { date: "Nov 30", text: "Weekly certification for week ending Nov 29 submitted" },
];

export default function Dashboard() {
  return (
    <AppShell>
      <h1 className="text-[26px] font-medium text-[#1A1A1A]">Welcome back, Jordan</h1>
      <p className="mt-1 text-[14px] text-[#5C5C5C]">Tuesday, December 8</p>

      <section className="mt-6 rounded border border-[#0F7EE8]/25 bg-white p-5">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-start gap-4">
            <div className="flex size-11 items-center justify-center rounded bg-[#0F7EE8]/10">
              <CalendarCheck size={22} className="text-[#0F7EE8]" />
            </div>
            <div>
              <p className="text-[15px] font-medium text-[#1A1A1A]">
                Certify for the week ending Sunday, December 6
              </p>
              <p className="mt-0.5 text-[13px] text-[#5C5C5C]">
                Takes about 10 minutes &middot; Due Friday, December 11 at 11:59 PM
              </p>
            </div>
          </div>
          <Button className="text-[15px]">Certify now</Button>
        </div>
      </section>

      <section className="mt-4 grid grid-cols-2 gap-4">
        <div className="rounded border border-[#E4E7EC] bg-white p-5">
          <div className="flex items-center justify-between">
            <p className="text-[13px] font-medium text-[#5C5C5C]">Claim status</p>
            <span className="inline-flex items-center gap-1 rounded-full bg-[#2A9D63]/10 px-2.5 py-0.5 text-[12px] font-medium text-[#2A9D63]">
              <CheckCircle size={13} weight="bold" /> Active
            </span>
          </div>
          <p className="mt-3 text-[15px] text-[#1A1A1A]">Regular unemployment benefits</p>
          <dl className="mt-3 space-y-2 text-[13px]">
            <div className="flex justify-between">
              <dt className="text-[#5C5C5C]">Benefit year</dt>
              <dd className="text-[#1A1A1A]">Nov 15, 2026 &ndash; Nov 14, 2027</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-[#5C5C5C]">Weekly claims filed</dt>
              <dd className="text-[#1A1A1A]">3 of 26</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-[#5C5C5C]">Weekly benefit amount</dt>
              <dd className="text-[#1A1A1A]">$487.00</dd>
            </div>
          </dl>
        </div>

        <div className="rounded border border-[#E4E7EC] bg-white p-5">
          <p className="text-[13px] font-medium text-[#5C5C5C]">Upcoming payment</p>
          <p className="mt-3 text-[28px] font-semibold text-[#1A1A1A]">$487.00</p>
          <p className="mt-1 text-[13px] text-[#5C5C5C]">Scheduled for Wednesday, December 9</p>
          <p className="mt-4 text-[13px] text-[#4A4A4A]">Direct deposit to checking &bull;&bull;&bull;&bull;4821</p>
        </div>
      </section>

      <section className="mt-4 grid grid-cols-4 gap-4">
        {QUICK_ACTIONS.map(({ label, icon: ItemIcon }) => (
          <Link
            key={label}
            href="#"
            className="group rounded border border-[#E4E7EC] bg-white p-4 hover:border-[#0F7EE8]/40"
          >
            <ItemIcon size={20} className="text-[#0F7EE8]" />
            <p className="mt-3 text-[13px] font-medium leading-snug text-[#1A1A1A]">{label}</p>
            <ArrowRight
              size={14}
              className="mt-2 text-[#5C5C5C] transition-transform group-hover:translate-x-0.5"
            />
          </Link>
        ))}
      </section>

      <section className="mt-4 rounded border border-[#E4E7EC] bg-white p-5">
        <p className="text-[13px] font-medium text-[#5C5C5C]">Recent activity</p>
        <ul className="mt-3 divide-y divide-[#E4E7EC]">
          {ACTIVITY.map(({ date, text }) => (
            <li key={text} className="flex items-baseline gap-4 py-2.5 first:pt-0 last:pb-0">
              <span className="w-11 shrink-0 text-[12px] text-[#5C5C5C]">{date}</span>
              <span className="text-[14px] text-[#1A1A1A]">{text}</span>
            </li>
          ))}
        </ul>
      </section>

      <p className="mt-6 text-[12px] text-[#5C5C5C]">Prototype with dummy data. Next up: weekly certification list + wizard.</p>
    </AppShell>
  );
}
