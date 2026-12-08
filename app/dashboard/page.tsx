export default function Dashboard() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-white px-6">
      <div className="w-[480px] max-w-full text-center">
        <h1 className="text-[26px] font-medium text-[#1A1A1A]">You&apos;re signed in</h1>
        <p className="mt-3 text-[16px] text-[#4A4A4A]">Active claim &mdash; weeks 3 of 26</p>
        <p className="mt-6 text-[14px] text-[#5C5C5C]">
          Dummy data from lib/fixtures.ts. Next up in the prototype: weekly certification.
        </p>
      </div>
    </main>
  );
}
