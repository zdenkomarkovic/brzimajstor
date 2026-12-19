import Link from "next/link";
import { buildMetadata } from "@/lib/metadata";
import { buildBreadcrumbJsonLd } from "@/lib/schema";
import { JsonLd } from "@/components/seo/JsonLd";
import { CTASection } from "@/components/sections/CTASection";
import { SERVICES } from "@/lib/constants";

export const metadata = buildMetadata({
  title: "O nama – majstori sa 20 godina iskustva",
  description:
    "HausMajstor Beograd: tim majstora sa 20 godina iskustva u vodovodu, elektrici, kanalizaciji i grejanju. Izlazimo na adresu 0-24 širom Beograda.",
  url: "/o-nama",
});

export default function ONamaPage() {
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Početna", path: "/" },
    { name: "O nama", path: "/o-nama" },
  ]);

  return (
    <>
      <JsonLd data={breadcrumbJsonLd} />

      <section className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
        <h1 className="font-heading text-3xl font-extrabold text-primary sm:text-4xl">
          O nama – HausMajstor Beograd
        </h1>
        <p className="mt-5 text-base leading-relaxed text-primary/80">
          HausMajstor Beograd je tim majstora koji se hitnim i svakodnevnim
          kućnim popravkama bavi više od 20 godina. Radimo u vodovodu, elektrici,
          kanalizaciji i grejanju, a izlazimo na adresu 0-24, svakog dana u
          nedelji, širom Beograda.
        </p>

        <h2 className="mt-10 font-heading text-xl font-bold text-primary sm:text-2xl">
          Ko radi kod vas u stanu ili kući
        </h2>
        <p className="mt-4 text-sm leading-relaxed text-primary/80">
          Nismo jedan majstor sa telefonom, već tim od više ljudi. Zato možemo
          da odgovorimo i kada je kvar noću, u nedelju ili za praznik, i da na
          teren pošaljemo nekoga ko se bavi baš tom vrstom posla. Dvadeset godina
          rada na stanovima, kućama i poslovnim prostorima znači da smo videli
          većinu kvarova koji se u Beogradu pojavljuju, od stare instalacije u
          zgradi iz prošlog veka do nove gradnje.
        </p>

        <h2 className="mt-10 font-heading text-xl font-bold text-primary sm:text-2xl">
          Kako radimo
        </h2>
        <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-relaxed text-primary/80">
          <li>Pozovete nas i opišete kvar, a mi telefonom dogovorimo dolazak i okvirnu cenu.</li>
          <li>Na adresi procenimo stvarno stanje i pre početka posla potvrdimo cenu.</li>
          <li>Garanciju dogovaramo unapred, a ona zavisi od vrste posla i ugrađenog materijala.</li>
          <li>Posle radova ostavljamo uredan prostor.</li>
        </ul>
        <p className="mt-4 text-sm leading-relaxed text-primary/80">
          Više o tome kako se formira cena pročitajte na stranici{" "}
          <Link href="/cene" className="font-semibold text-accent-dark underline">
            Cene i garancija
          </Link>
          .
        </p>

        <h2 className="mt-10 font-heading text-xl font-bold text-primary sm:text-2xl">
          Čime se bavimo
        </h2>
        <ul className="mt-4 space-y-2 text-sm text-primary/80">
          {SERVICES.map((s) => (
            <li key={s.slug}>
              <Link href={`/${s.slug}`} className="font-semibold text-accent-dark underline">
                {s.title}
              </Link>{" "}
              – {s.keywords.slice(0, 3).join(", ").toLowerCase()} i druge popravke.
            </li>
          ))}
        </ul>
        <p className="mt-4 text-sm leading-relaxed text-primary/80">
          Pored toga radimo servis kućnih aparata, montažu nameštaja i sitne
          kućne popravke.
        </p>
      </section>

      <CTASection
        title="Treba vam majstor?"
        subtitle="Pozovite i dogovorite dolazak. Dostupni smo 0-24, svakog dana."
      />
    </>
  );
}
