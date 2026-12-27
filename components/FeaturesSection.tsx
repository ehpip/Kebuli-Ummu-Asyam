const features = [
  {
    title: 'Spices from the Middle East',
    description: 'We import them directly, so the rice tastes the way it does there.',
  },
  {
    title: 'Cooked every morning',
    description: 'Each batch of rice and meat is made the same day. We never serve leftovers.',
  },
  {
    title: 'Portions that fill you up',
    description: 'Arabian hospitality means nobody leaves the table hungry.',
  },
  {
    title: 'Halal ingredients',
    description: 'Everything we cook with is halal, and we use premium cuts of meat.',
  },
];

export function FeaturesSection() {
  return (
    <section className="bg-ink py-20 text-rice lg:py-32">
      <div className="mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-[2fr_3fr] lg:gap-20">
        <h2 className="text-balance font-display text-4xl font-semibold leading-[1.08] tracking-[-0.01em] lg:text-[56px] lg:tracking-[-0.02em]">
          How we cook it
        </h2>
        <dl className="grid gap-x-12 sm:grid-cols-2">
          {features.map((feature) => (
            <div key={feature.title} className="border-t border-rice/15 pb-10 pt-6">
              <dt className="font-display text-2xl font-medium">{feature.title}</dt>
              <dd className="mt-2 leading-6 text-rice/70">{feature.description}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
