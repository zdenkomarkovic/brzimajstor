import Link from "next/link";
import { buildMetadata } from "@/lib/metadata";
import { buildBreadcrumbJsonLd } from "@/lib/schema";
import { JsonLd } from "@/components/seo/JsonLd";
import { FAQ } from "@/components/sections/FAQ";
import { CTASection } from "@/components/sections/CTASection";

export const metadata = buildMetadata({
  title: "Cene i garancija majstorskih usluga u Beogradu",
  description:
    "Kako se formira cena majstora u Beogradu: od čega zavisi, kako dogovaramo okvirnu cenu telefonom i kako funkcioniše garancija na radove.",
  url: "/cene",
});

const FAQ_ITEMS = [
  {
    question: "Koliko košta intervencija majstora u Beogradu?",
    answer:
      "Fiksnu cenu ne možemo da kažemo unapred, jer isti kvar može da bude sasvim različit posao. Zamena jedne slavine i saniranje pucanja cevi u zidu nisu isto. Zato okvirnu cenu dogovaramo telefonom, a tačnu potvrđujemo na adresi pre početka radova.",
  },
  {
    question: "Kako funkcioniše garancija?",
    answer:
      "Garancija zavisi od vrste posla i ugrađenog materijala. Šta tačno pokriva i koliko traje dogovaramo pre početka rada, zajedno sa cenom.",
  },
  {
    question: "Da li mogu da dobijem procenu preko poruke?",
    answer:
      "Da, možete da nam pošaljete opis kvara putem WhatsApp-a ili Viber-a, a fotografiju kvara pošaljite ako je to moguće, jer nam pomaže da procenimo posao pre dolaska.",
  },
];

export default function CenePage() {
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Početna", path: "/" },
    { name: "Cene i garancija", path: "/cene" },
  ]);

  return (
    <>
      <JsonLd data={breadcrumbJsonLd} />

      <section className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
        <h1 className="font-heading text-3xl font-extrabold text-primary sm:text-4xl">
          Cene i garancija
        </h1>
        <p className="mt-5 text-base leading-relaxed text-primary/80">
          Nemamo fiksni cenovnik, jer cena popravke zavisi od onoga što se
          zatekne iza zida, ispod sudopere ili u razvodnoj tabli. Umesto
          pogađanja, radimo ovako: cenu dogovaramo unapred i potvrđujemo je pre
          nego što se bilo šta započne.
        </p>

        <h2 className="mt-10 font-heading text-xl font-bold text-primary sm:text-2xl">
          Od čega zavisi cena
        </h2>
        <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-relaxed text-primary/80">
          <li>Vrsta i obim kvara (sitna zamena ili ozbiljnija sanacija).</li>
          <li>Potreban materijal i delovi.</li>
          <li>Pristup instalaciji (otvoren ili ukopan u zid, pod ili plafon).</li>
          <li>Hitnost i termin dolaska.</li>
          <li>Lokacija u Beogradu.</li>
        </ul>

        <h2 className="mt-10 font-heading text-xl font-bold text-primary sm:text-2xl">
          Kako izgleda dogovor o ceni
        </h2>
        <ol className="mt-4 list-decimal space-y-2 pl-5 text-sm leading-relaxed text-primary/80">
          <li>Pozovete nas ili pošaljete poruku i opišete kvar.</li>
          <li>Telefonom dobijate okvirnu cenu i vreme dolaska.</li>
          <li>Majstor na licu mesta proceni stanje i potvrdi cenu.</li>
          <li>Radovi počinju tek kada se složite sa cenom.</li>
        </ol>

        <h2 className="mt-10 font-heading text-xl font-bold text-primary sm:text-2xl">
          Garancija
        </h2>
        <p className="mt-4 text-sm leading-relaxed text-primary/80">
          Na izvedene radove i ugrađen materijal dajemo garanciju. Njen obim i
          trajanje zavise od vrste posla, pa ih ne navodimo unapred za sve
          slučajeve, već ih dogovaramo pre početka rada.
        </p>
        <p className="mt-4 text-sm leading-relaxed text-primary/80">
          Za usluge pogledajte{" "}
          <Link href="/vodoinstalater" className="font-semibold text-accent-dark underline">
            vodoinstalatera
          </Link>
          ,{" "}
          <Link href="/elektricar" className="font-semibold text-accent-dark underline">
            električara
          </Link>
          ,{" "}
          <Link
            href="/odgusenje-kanalizacije"
            className="font-semibold text-accent-dark underline"
          >
            odgušenje kanalizacije
          </Link>{" "}
          i{" "}
          <Link href="/servis-grejanja" className="font-semibold text-accent-dark underline">
            servis grejanja
          </Link>
          .
        </p>
      </section>

      <FAQ items={FAQ_ITEMS} title="Pitanja o ceni i garanciji" />

      <CTASection
        title="Želite okvirnu cenu?"
        subtitle="Pozovite i opišite kvar. Okvirnu cenu dobijate odmah, telefonom."
      />
    </>
  );
}
