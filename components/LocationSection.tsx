import { KITCHEN_ADDRESS, WHATSAPP_NUMBER, whatsappUrl } from '@/lib/contact';

const linkStyle = 'underline decoration-brass decoration-2 underline-offset-4 hover:decoration-ink';

export function LocationSection() {
  return (
    <section id="delivery" className="bg-rice-raised py-20 lg:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <h2 className="max-w-2xl text-balance font-display text-4xl font-semibold leading-[1.08] tracking-[-0.01em] lg:text-[56px] lg:tracking-[-0.02em]">
          Hot at your door in 30 to 45 minutes
        </h2>
        <dl className="mt-12 grid gap-x-12 gap-y-10 md:grid-cols-2 lg:mt-16">
          <div className="border-t border-ink/15 pt-6">
            <dt className="font-display text-2xl font-medium">Delivery</dt>
            <dd className="mt-2 max-w-md leading-6 text-ink-soft">
              We deliver within 10 km of our kitchen. The exact time depends on traffic.
            </dd>
          </div>
          <div className="border-t border-ink/15 pt-6">
            <dt className="font-display text-2xl font-medium">Opening hours</dt>
            <dd className="mt-2 leading-6 text-ink-soft">
              Every day, 10:00 AM to 10:00 PM
              <br />
              Last order at 9:30 PM
            </dd>
          </div>
          <div className="border-t border-ink/15 pt-6">
            <dt className="font-display text-2xl font-medium">Takeaway</dt>
            <dd className="mt-2 leading-6 text-ink-soft">
              {KITCHEN_ADDRESS ? (
                <a
                  href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(KITCHEN_ADDRESS)}`}
                  target="_blank"
                  rel="noreferrer"
                  className={linkStyle}
                >
                  {KITCHEN_ADDRESS}
                </a>
              ) : (
                <a href={whatsappUrl('Hello Arabian Rice, where can I pick up my order?')} target="_blank" rel="noreferrer" className={linkStyle}>
                  Ask us for the pickup address on WhatsApp
                </a>
              )}
            </dd>
          </div>
          <div className="border-t border-ink/15 pt-6">
            <dt className="font-display text-2xl font-medium">Large orders and catering</dt>
            <dd className="mt-2 leading-6 text-ink-soft">
              {WHATSAPP_NUMBER ? (
                <a href={whatsappUrl()} target="_blank" rel="noreferrer" className={linkStyle}>
                  Message us on WhatsApp, +{WHATSAPP_NUMBER}
                </a>
              ) : (
                '[WhatsApp number]'
              )}
            </dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
