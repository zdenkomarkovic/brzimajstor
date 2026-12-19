import Link from "next/link";
import { JsonLd } from "@/components/seo/JsonLd";
import { ServiceHero } from "@/components/sections/ServiceHero";
import { FAQ } from "@/components/sections/FAQ";
import { CTASection } from "@/components/sections/CTASection";
import { buildBreadcrumbJsonLd, buildServiceJsonLd } from "@/lib/schema";
import { SERVICES } from "@/lib/constants";
import { EXTRA_SERVICES, type ExtraService } from "@/lib/extraServices";

function relatedLink(slug: string): { href: string; label: string } | null {
  const main = SERVICES.find((s) => s.slug === slug);
  if (main) return { href: `/${main.slug}`, label: main.title };
  const extra = EXTRA_SERVICES.find((s) => s.slug === slug);
  if (extra) return { href: `/${extra.slug}`, label: extra.label };
  return null;
}

export function ExtraServicePage({ service }: { service: ExtraService }) {
  const serviceJsonLd = buildServiceJsonLd({
    name: service.label,
    description: service.description,
    slug: service.slug,
  });
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Početna", path: "/" },
    { name: service.label, path: `/${service.slug}` },
  ]);
  const related = service.related
    .map(relatedLink)
    .filter((l): l is { href: string; label: string } => l !== null);

  return (
    <>
      <JsonLd data={serviceJsonLd} />
      <JsonLd data={breadcrumbJsonLd} />

      <ServiceHero
        eyebrow={service.label}
        title={service.h1}
        intro={service.intro}
        image={service.image}
        imageAlt={service.imageAlt}
      />

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <div className="grid gap-10 md:grid-cols-2">
          <div>
            <h2 className="font-heading text-xl font-bold text-primary sm:text-2xl">
              Šta sve radimo
            </h2>
            <ul className="mt-5 space-y-3">
              {service.works.map((work) => (
                <li key={work} className="flex items-start gap-2 text-sm text-primary/80">
                  <span className="mt-0.5 text-accent-dark">✓</span>
                  {work}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="font-heading text-xl font-bold text-primary sm:text-2xl">
              Kako izgleda dolazak
            </h2>
            <ol className="mt-5 space-y-3">
              {service.steps.map((step, i) => (
                <li key={step} className="flex items-start gap-3 text-sm text-primary/80">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-accent text-xs font-bold text-primary-dark">
                    {i + 1}
                  </span>
                  {step}
                </li>
              ))}
            </ol>
            <p className="mt-6 text-sm text-primary/70">
              Cenu dogovaramo unapred, a više o tome pročitajte na stranici{" "}
              <Link href="/cene" className="font-semibold text-accent-dark hover:underline">
                Cene i garancija
              </Link>
              .
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-4 pb-16 sm:px-6">
        {service.sections.map((section) => (
          <div key={section.heading} className="mb-10 last:mb-0">
            <h2 className="font-heading text-xl font-bold text-primary sm:text-2xl">
              {section.heading}
            </h2>
            {section.paragraphs.map((p) => (
              <p key={p} className="mt-4 text-sm leading-relaxed text-primary/80">
                {p}
              </p>
            ))}
          </div>
        ))}
      </section>

      <FAQ items={service.faq} title={`Pitanja: ${service.label.toLowerCase()}`} />

      {related.length > 0 && (
        <section className="mx-auto max-w-3xl px-4 pb-16 sm:px-6">
          <h2 className="font-heading text-xl font-bold text-primary">
            Povezane usluge
          </h2>
          <ul className="mt-4 flex flex-wrap gap-2">
            {related.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  className="inline-block rounded-full border border-primary/15 px-4 py-2 text-sm font-medium text-primary transition hover:border-accent hover:text-accent-dark"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      <CTASection title={service.ctaTitle} subtitle={service.ctaSubtitle} />
    </>
  );
}
