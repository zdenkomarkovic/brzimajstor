import { buildMetadata } from "@/lib/metadata";
import { buildBreadcrumbJsonLd } from "@/lib/schema";
import { JsonLd } from "@/components/seo/JsonLd";
import { EMAIL, EMAIL_HREF, PHONE_DISPLAY, SITE_NAME } from "@/lib/constants";

export const metadata = buildMetadata({
  title: "Politika privatnosti",
  description:
    "Politika privatnosti HausMajstor Beograd: koje podatke prikupljamo preko kontakt forme i analitike, zašto, koliko ih čuvamo i kako možete da ostvarite svoja prava.",
  url: "/politika-privatnosti",
});

export default function PrivacyPage() {
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Početna", path: "/" },
    { name: "Politika privatnosti", path: "/politika-privatnosti" },
  ]);

  return (
    <>
      <JsonLd data={breadcrumbJsonLd} />
      <section className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
        <h1 className="font-heading text-3xl font-extrabold text-primary sm:text-4xl">
          Politika privatnosti
        </h1>
        <p className="mt-5 text-sm leading-relaxed text-primary/80">
          Ova politika objašnjava koje podatke o vama prikuplja sajt{" "}
          {SITE_NAME} (majstor-bg.rs), zašto ih prikuplja i kako možete da
          ostvarite svoja prava u skladu sa Zakonom o zaštiti podataka o
          ličnosti Republike Srbije.
        </p>

        <h2 className="mt-10 font-heading text-xl font-bold text-primary">
          Ko je rukovalac podacima
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-primary/80">
          Rukovalac je {SITE_NAME}. Kontakt za sva pitanja o privatnosti:{" "}
          <a href={EMAIL_HREF} className="font-semibold text-accent-dark hover:underline">
            {EMAIL}
          </a>{" "}
          ili telefon {PHONE_DISPLAY}.
        </p>

        <h2 className="mt-10 font-heading text-xl font-bold text-primary">
          Koje podatke prikupljamo
        </h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed text-primary/80">
          <li>
            <strong>Kontakt forma:</strong> ime, email adresa, broj telefona
            (nije obavezan) i sadržaj poruke koju pošaljete.
          </li>
          <li>
            <strong>Poziv, WhatsApp i Viber:</strong> broj telefona i
            sadržaj poruke koje nam sami pošaljete.
          </li>
          <li>
            <strong>Analitika sajta:</strong> anonimizovani podaci o
            poseti (stranice koje ste otvorili, uređaj, pregledač, približna
            lokacija) i klikovi na telefon, WhatsApp i Viber linkove, preko
            Google Analytics-a.
          </li>
        </ul>

        <h2 className="mt-10 font-heading text-xl font-bold text-primary">
          Zašto ih koristimo
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-primary/80">
          Podatke iz kontakt forme koristimo samo da bismo odgovorili na vaš
          upit i dogovorili uslugu. Podatke iz analitike koristimo da
          razumemo kako se sajt koristi i da ga poboljšamo. Podatke ne
          prodajemo i ne koristimo ih za slanje reklamnih poruka bez vašeg
          pristanka.
        </p>

        <h2 className="mt-10 font-heading text-xl font-bold text-primary">
          Kolačići i Google Analytics
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-primary/80">
          Sajt koristi Google Analytics, koji postavlja kolačiće radi merenja
          posete. Možete da ih onemogućite u podešavanjima svog pregledača ili
          instaliranjem Google Analytics Opt-out dodatka. Više o obradi
          podataka pronaći ćete u Google politici privatnosti.
        </p>

        <h2 className="mt-10 font-heading text-xl font-bold text-primary">
          Ko još može da vidi podatke
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-primary/80">
          Poruke iz kontakt forme se šalju putem servisa za slanje email
          poruka, a sajt se isporučuje preko servisa za hosting. Ovi
          pružaoci usluga podatke obrađuju samo da bi omogućili rad sajta.
          Podatke ne dajemo trećim licima, osim kada to zahteva zakon.
        </p>

        <h2 className="mt-10 font-heading text-xl font-bold text-primary">
          Koliko dugo čuvamo podatke
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-primary/80">
          Poruke iz kontakt forme čuvamo onoliko koliko je potrebno da se
          upit reši i ne duže nego što zakon dozvoljava. Podaci iz
          analitike čuvaju se u skladu sa podešavanjima Google Analytics-a.
        </p>

        <h2 className="mt-10 font-heading text-xl font-bold text-primary">
          Vaša prava
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-primary/80">
          Imate pravo da zatražite uvid u svoje podatke, njihovu ispravku,
          brisanje ili ograničenje obrade, kao i da uložite prigovor. Zahtev
          pošaljite na {EMAIL}. Ako smatrate da su vam prava povređena,
          možete da se obratite Povereniku za informacije od javnog značaja i
          zaštitu podataka o ličnosti.
        </p>

        <p className="mt-10 text-xs text-primary/60">
          Poslednja izmena: decembar 2026.
        </p>
      </section>
    </>
  );
}
