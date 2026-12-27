export function PromoSection() {
  return (
    <section className="rim-t rim-b bg-saffron">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 px-6 py-16 md:flex-row md:items-center md:justify-between">
        <div>
          <h2 className="max-w-2xl text-balance font-display text-[32px] font-semibold leading-[1.1] lg:text-[40px] lg:tracking-[-0.02em]">
            20% off this weekend, and a free drink with every mandhi
          </h2>
          <p className="mt-3 text-lg">Mention the promo when you send your order</p>
        </div>
        <a
          href="#menu"
          className="inline-flex h-12 shrink-0 items-center self-start rounded-lg bg-ink px-5 font-medium text-rice transition-[background-color,transform] duration-150 hover:bg-ink-raised active:scale-[0.98] md:self-auto"
        >
          Choose a mandhi
        </a>
      </div>
    </section>
  );
}
