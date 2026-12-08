import CreateAccountForm from "@/components/CreateAccountForm";
import PhotoCarousel from "@/components/PhotoCarousel";

const base =
  process.env.PREVIEW_EXPORT === "1" ? "/pa-uc-system" : "";

const slides = [
  {
    src: `${base}/capitol.jpg`,
    alt: "The Pennsylvania State Capitol in Harrisburg under a blue sky",
  },
  {
    src: `${base}/capitol-facade.jpg`,
    alt: "Front facade and dome of the Pennsylvania State Capitol",
  },
  {
    src: `${base}/susquehanna-sunset.jpg`,
    alt: "Sunset over the Susquehanna River bridges in Harrisburg",
  },
];
import Logo from "@/components/Logo";

export default function CreateAccount() {
  return (
    <main className="grid min-h-screen lg:grid-cols-2">
      <section className="flex flex-col bg-white">
        <header className="flex justify-center pt-5">
          <Logo />
        </header>
        <div className="flex flex-1 items-center justify-center px-6 py-10">
          <CreateAccountForm />
        </div>
        <footer className="pb-6 text-center text-[14px] text-[#5C5C5C]">
          &copy; PA Department of Labor &amp; Industry 2026
        </footer>
      </section>

      <section className="relative hidden lg:block">
        {/* Photo: Pennsylvania State Capitol, Harrisburg (user photo) */}
        <PhotoCarousel slides={slides} />
      </section>
    </main>
  );
}
