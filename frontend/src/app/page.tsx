import Dashboard from "@/components/requests/Dashboard";
import HeroIllustration from "@/components/illustrations/HeroIllustration";

export default function Home() {
  return (
    <Dashboard>
      <section className="enter grid items-center gap-4 py-12 md:grid-cols-[1.25fr_1fr] lg:py-16">
        <div>
          <h1 className="text-[clamp(2rem,5.3vw,4.75rem)] leading-[1.06] tracking-[-0.06em]">
            Get the right quote.<br />
            <span className="accent-text">Make the right choice.</span>
          </h1>
          <p className="mt-5 max-w-md text-base leading-relaxed text-muted lg:text-lg">
            Request a service, compare provider quotes and find the best fit for your budget.
          </p>
        </div>
        <div className="mx-auto w-full max-w-xs md:max-w-lg">
          <HeroIllustration />
        </div>
      </section>
    </Dashboard>
  );
}
