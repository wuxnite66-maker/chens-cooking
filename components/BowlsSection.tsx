import Image from "next/image";
import type { Content } from "@/content/site";
import { Reveal, RevealItem } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

/** Signature bowls — photo cards with a single shared price. */
export function BowlsSection({ site }: { site: Content }) {
  const { bowls } = site;

  return (
    <section id="bowls" className="scroll-mt-24">
      <SectionHeading eyebrow={bowls.eyebrow} title={bowls.title} align="center" />
      <Reveal className="mx-auto mt-4 max-w-2xl text-center">
        <p className="text-lg text-muted">{bowls.sub}</p>
        <p className="mt-5 inline-flex items-baseline gap-1.5 rounded-full border border-[rgba(201,162,75,0.4)] bg-[rgba(201,162,75,0.08)] px-6 py-2.5">
          <span className="tabular font-serif text-3xl font-bold text-gold-soft">{bowls.price}</span>
          <span className="text-lg font-semibold text-gold">Ft</span>
          <span className="ml-1 text-sm text-muted">{bowls.priceNote}</span>
        </p>
      </Reveal>

      <Reveal stagger staggerDelay={0.12} className="mt-10 grid gap-6 sm:grid-cols-2">
        {bowls.items.map((item) => (
          <RevealItem key={item.name}>
            <article className="group h-full overflow-hidden rounded-2xl border border-line bg-surface transition-colors duration-300 hover:border-[rgba(201,162,75,0.5)]">
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image
                  src={item.image}
                  alt={item.alt}
                  fill
                  sizes="(min-width: 640px) 50vw, 100vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                />
              </div>
              <div className="p-6">
                <h3 className="font-serif text-xl font-semibold text-cream">{item.name}</h3>
                <p className="mt-2 text-[0.95rem] leading-relaxed text-muted">{item.desc}</p>
              </div>
            </article>
          </RevealItem>
        ))}
      </Reveal>
    </section>
  );
}
