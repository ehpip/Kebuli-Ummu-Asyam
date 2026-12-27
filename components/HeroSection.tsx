import Image from 'next/image';

export function HeroSection() {
  return (
    <section id="home" className="relative overflow-hidden bg-saffron lg:flex lg:min-h-[calc(100svh-64px)] lg:items-center">
      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 pt-12 lg:py-16">
        <div className="lg:w-[46%]">
          <h1 className="text-balance font-display text-[44px] font-semibold leading-[1.02] tracking-[-0.02em] lg:text-[72px] lg:tracking-[-0.03em]">
            Arabian rice, cooked fresh every morning
          </h1>
          <p className="mt-6 max-w-md text-lg leading-7">
            Briyani, mandhi and kabuli with tender, slow-cooked meat. We deliver
            within 10 km in 30 to 45 minutes, or you can pick it up.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#menu"
              className="inline-flex h-12 items-center rounded-lg bg-ink px-5 font-medium text-rice transition-[background-color,transform] duration-150 hover:bg-ink-raised active:scale-[0.98]"
            >
              Order from the menu
            </a>
            <a
              href="#best-sellers"
              className="inline-flex h-12 items-center rounded-lg bg-saffron-light px-5 font-medium transition-[background-color,transform] duration-150 hover:bg-[#fbcf73] active:scale-[0.98]"
            >
              See best sellers
            </a>
          </div>
        </div>
      </div>
      <Image
        src="/tray.webp"
        alt="Illustration of a brass tray seen from above, filled with briyani, mandhi and kabuli rice"
        width={1600}
        height={1600}
        priority
        sizes="(min-width: 1024px) 60vw, 130vw"
        className="-mb-[45%] ml-[-10%] mt-8 w-[120%] max-w-none lg:absolute lg:left-[50%] lg:top-1/2 lg:m-0 lg:w-[max(58vw,100svh)] lg:-translate-y-1/2"
      />
    </section>
  );
}
