// Dodatne majstorske usluge (hausmajstor) - svaka ima sopstvenu stranicu.
// Sadrzaj je pisan iskljucivo na osnovu usluga koje sajt vec navodi
// (kucni aparati, montaza namestaja, vesanje polica i televizora, sitne
// popravke, bojleri, slavine, vodokotlici, lusteri i rasveta).
// Namerno bez konkretnih cena i rokova - oni se dogovaraju pozivom.

export interface ExtraSection {
  heading: string;
  paragraphs: string[];
}

export interface ExtraService {
  slug: string;
  /** Kratak naziv za linkove i nav, npr. "Montaža nameštaja" */
  label: string;
  /** Sadrzaj za buildMetadata({ title }) - brend sufiks dodaje buildMetadata */
  metaTitle: string;
  description: string;
  h1: string;
  intro: string;
  image: string;
  imageAlt: string;
  /** Spisak radova */
  works: string[];
  sections: ExtraSection[];
  steps: string[];
  faq: { question: string; answer: string }[];
  /** Slug-ovi povezanih stranica (glavne usluge i druge dodatne usluge) */
  related: string[];
  ctaTitle: string;
  ctaSubtitle: string;
}

export const EXTRA_SERVICES: ExtraService[] = [
  {
    slug: "montaza-namestaja",
    label: "Montaža nameštaja",
    metaTitle: "Montaža nameštaja Beograd",
    description:
      "Montaža nameštaja u Beogradu na vašoj adresi: ormari, kreveti, komode, kuhinjski elementi i police. Majstor dolazi sa alatom, sklapa uredno i kuću ostavlja čistu.",
    h1: "Montaža nameštaja u Beogradu na vašoj adresi",
    intro:
      "Kupili ste ormar, krevet ili komodu i nemate vremena ni alata da ih sklapate? Majstor dolazi na adresu, sklapa nameštaj prema uputstvu proizvođača i postavlja ga tamo gde vam treba.",
    image: "/24857.jpg",
    imageAlt: "Majstor sklapa nameštaj u stanu u Beogradu",
    works: [
      "Montaža garderobera i plakara sa kliznim i krilnim vratima",
      "Sklapanje kreveta, ležajeva i podizača",
      "Montaža komoda, noćnih ormarića i TV komoda",
      "Sklapanje radnih stolova, polica i biblioteka",
      "Montaža kuhinjskih elemenata i radnih površina",
      "Učvršćivanje nameštaja za zid radi sigurnosti",
      "Demontaža nameštaja pre selidbe i ponovna montaža na novoj adresi",
      "Prepravka i podešavanje vrata, fioka i šarki",
    ],
    sections: [
      {
        heading: "Zašto je bolje da nameštaj sklapa majstor",
        paragraphs: [
          "Ploče od iverice i MDF-a ne opraštaju greške. Jedan pogrešno okrenut deo ili previše zategnut šraf može da napravi pukotinu ili da vrata ormara ne naležu kako treba. Majstor koji svakodnevno sklapa nameštaj zna redosled koraka i izbegava greške koje se kasnije ne mogu popraviti.",
          "Pored toga, ušteda vremena je velika. Sklapanje velikog plakara ume da traje ceo dan onome ko to radi prvi put, a iskusan majstor ga završi mnogo brže i uz pravi alat.",
        ],
      },
      {
        heading: "Šta je važno pre nego što majstor dođe",
        paragraphs: [
          "Dobro je da svi delovi i uputstvo budu u kutiji i da prostor u kome se nameštaj sklapa bude slobodan. Ako je nameštaj naručen iz inostranstva ili sa više ploča, proverite da ništa ne nedostaje, jer se nedostajući deo ne može nadoknaditi na licu mesta.",
          "Ako planirate da nameštaj ide uz zid, recite nam kakav je zid (beton, gips-karton, cigla). Od toga zavisi koji tipl se koristi za učvršćivanje i da li je potrebno posebno pojačanje.",
        ],
      },
      {
        heading: "Nameštaj uz zid i bezbednost dece",
        paragraphs: [
          "Visoki ormari, komode i police mogu da se prevrnu, naročito ako u kući ima male dece. Zato visoki nameštaj preporučujemo da se uvek učvrsti za zid, što je brz posao koji se radi pri samoj montaži.",
        ],
      },
    ],
    steps: [
      "Pozovete nas ili pošaljete poruku sa opisom nameštaja (šta je i koliko ima delova).",
      "Dogovorimo termin i okvirnu cenu.",
      "Majstor sklopi nameštaj na adresi i postavi ga na željeno mesto.",
      "Zajedno proverite da vrata i fioke rade kako treba.",
    ],
    faq: [
      {
        question: "Da li montirate nameštaj koji sam kupio u bilo kojoj prodavnici?",
        answer:
          "Da, montiramo nameštaj iz različitih prodavnica i od različitih proizvođača. Važno je da su svi delovi i uputstvo kompletni.",
      },
      {
        question: "Možete li da rasklopite nameštaj pre selidbe i sklopite ga na novoj adresi?",
        answer:
          "Da. Nameštaj rasklapamo pažljivo, tako da se kasnije može ponovo sklopiti, i montiramo ga na novoj adresi.",
      },
      {
        question: "Da li učvršćujete ormare za zid?",
        answer:
          "Da, visoki nameštaj učvršćujemo za zid odgovarajućim tiplama, prema vrsti zida.",
      },
      {
        question: "Kako da dobijem cenu montaže?",
        answer:
          "Pošaljite nam poruku sa opisom nameštaja (na primer ormar sa tri vrata ili krevet sa podizačem) i dogovorimo okvirnu cenu pre dolaska.",
      },
    ],
    related: ["vesanje-polica-i-televizora", "sitne-kucne-popravke", "elektricar"],
    ctaTitle: "Treba vam montaža nameštaja?",
    ctaSubtitle: "Pozovite i dogovorite termin. Majstor dolazi na adresu sa alatom.",
  },
  {
    slug: "vesanje-polica-i-televizora",
    label: "Vešanje polica i televizora",
    metaTitle: "Vešanje polica i televizora Beograd",
    description:
      "Vešanje polica, televizora, karniša, ogledala i slika u Beogradu. Pravilno bušenje i tiplovanje u beton, ciglu i gips-karton, uz uredan rad bez oštećenja zida.",
    h1: "Vešanje polica, televizora i karniša u Beogradu",
    intro:
      "Vešanje na zid deluje jednostavno, dok se ne zabije burgija u cev ili dok polica ne popusti pod teretom. Majstor proverava zid, bira odgovarajući tipl i sve postavlja ravno i čvrsto.",
    image: "/24857.jpg",
    imageAlt: "Majstor postavlja policu na zid u stanu u Beogradu",
    works: [
      "Vešanje TV-a na zidni nosač",
      "Montaža polica, konzola i zidnih organizera",
      "Postavljanje karniša i šina za zavese",
      "Vešanje ogledala, slika i dekorativnih elemenata",
      "Montaža zidnih ormarića i kuhinjskih gornjih elemenata",
      "Postavljanje kačalki, vešalica i držača",
      "Bušenje i tiplovanje u beton, ciglu i gips-karton",
      "Skrivanje kablova uz TV prema dogovoru",
    ],
    sections: [
      {
        heading: "Vrsta zida određuje vrstu tipla",
        paragraphs: [
          "Beton i puna cigla trpe težak teret uz odgovarajući tipl, dok šuplja cigla i gips-karton traže posebne vrste tiplova i često drugačiji raspored šrafova. Ako se TV ili teška polica okači na pogrešan tipl, vremenom izvuče šrafove iz zida, a posledice mogu biti ozbiljne.",
          "Zato pre bušenja procenjujemo od čega je zid i koliko tereta nosi, pa tek onda biramo način učvršćivanja.",
        ],
      },
      {
        heading: "Bezbednost: cevi i kablovi u zidu",
        paragraphs: [
          "Iza zida često prolaze električni kablovi i vodovodne cevi. Pre bušenja proveravamo najverovatniju trasu, naročito iznad utičnica i prekidača i oko kupatila i kuhinje, kako ne bismo oštetili instalaciju.",
        ],
      },
      {
        heading: "Visina i raspored",
        paragraphs: [
          "TV se postavlja tako da mu je sredina otprilike u visini očiju kada sedite, polica tako da se ne udara glavom, a karniš dovoljno visoko i široko da se zavesa lepo povuče. Pre bušenja označimo raspored, pa vam pokažemo kako će izgledati.",
        ],
      },
    ],
    steps: [
      "Opišete šta treba okačiti i na koji zid (i težinu, ako je poznata).",
      "Dogovorimo termin i okvirnu cenu.",
      "Majstor označi raspored, proveri zid i izbuši.",
      "Sve se postavi ravno, a posle posla ostaje uredan prostor.",
    ],
    faq: [
      {
        question: "Da li dolazite sa nosačem za TV ili ga ja kupujem?",
        answer:
          "Nosač možete da kupite sami, a ako vam treba savet koji nosač odgovara vašem televizoru, pozovite pa ćemo preporučiti pre kupovine.",
      },
      {
        question: "Možete li da okačite TV na zid od gips-kartona?",
        answer:
          "Da, ali uz odgovarajuću ugradnju i procenu nosivosti zida. Ako zid ne može da izdrži teret, predložićemo drugo rešenje.",
      },
      {
        question: "Koliko traje vešanje jedne police?",
        answer:
          "Jedna polica traje kratko, a duže traje kada se okači više elemenata ili kada treba proveriti zid. Procenu dajemo pri pozivu.",
      },
      {
        question: "Da li ostavljate zid čist posle bušenja?",
        answer:
          "Da, posle posla čistimo prašinu i otpad koji nastane tokom bušenja.",
      },
    ],
    related: ["montaza-namestaja", "sitne-kucne-popravke", "elektricar"],
    ctaTitle: "Treba da okačite TV ili policu?",
    ctaSubtitle: "Pozovite i dogovorite termin. Radimo uredno i bez oštećenja zida.",
  },
  {
    slug: "servis-kucnih-aparata",
    label: "Servis kućnih aparata",
    metaTitle: "Servis kućnih aparata Beograd",
    description:
      "Popravka rerni, mašina za veš i sudove, bojlera i drugih kućnih aparata u Beogradu na vašoj adresi. Dijagnostika kvara i dogovor o ceni pre početka rada.",
    h1: "Servis kućnih aparata u Beogradu – popravka na vašoj adresi",
    intro:
      "Mašina za veš ne ispušta vodu, rerna ne greje ili mašina za sudove curi? Majstor dolazi na adresu, utvrdi uzrok kvara i dogovori popravku pre nego što počne.",
    image: "/2149176716.jpg",
    imageAlt: "Majstor popravlja kućni aparat u stanu u Beogradu",
    works: [
      "Popravka mašina za veš (ne ispušta vodu, ne centrifugira, curi)",
      "Popravka mašina za sudove (ne pere, ne ispušta vodu, curi)",
      "Popravka i servis električnih i kombinovanih rerni",
      "Zamena grejača, termostata i prekidača na aparatima",
      "Servis bojlera i električnih grejnih tela",
      "Čišćenje filtera i pumpi na mašinama",
      "Zamena creva i brtvi na aparatima za vodu",
      "Dijagnostika kvara i savet da li se popravka isplati",
    ],
    sections: [
      {
        heading: "Najčešći kvarovi i šta oni obično znače",
        paragraphs: [
          "Mašina za veš koja ne ispušta vodu najčešće ima zapušen filter ili pumpu, a ona koja ne centrifugira može da ima problem sa kaišem, motorom ili neravnotežom. Mašina za sudove koja ostavlja talog često ima zapušen filter ili problem sa dotokom vode.",
          "Rerna koja ne greje obično ima pokvaren grejač ili termostat, a ako greje neravnomerno, razlog može da bude ventilator ili sam termostat. Tačan uzrok se utvrđuje pregledom aparata.",
        ],
      },
      {
        heading: "Šta možete sami da proverite pre poziva",
        paragraphs: [
          "Proverite da li aparat uopšte ima napajanje (utičnica, osigurač) i da li je dotok vode otvoren. Kod mašina za veš i sudove očistite filter prema uputstvu. Ako aparat i dalje ne radi, ne pokušavajte da ga rasklapate dok je priključen na struju.",
        ],
      },
      {
        heading: "Da li se popravka isplati",
        paragraphs: [
          "Kod starijih aparata ponekad je jeftinije kupiti novi nego popraviti stari. Nakon dijagnostike iskreno ćemo vam reći šta se isplati, a odluka je uvek na vama.",
        ],
      },
    ],
    steps: [
      "Opišete aparat (marka, model ako je poznat) i kako se kvar ispoljava.",
      "Dogovorimo termin i okvirnu cenu pregleda.",
      "Majstor na adresi utvrdi uzrok kvara.",
      "Predložimo popravku i cenu, a posao počinje tek kad se složite.",
    ],
    faq: [
      {
        question: "Da li popravljate sve marke aparata?",
        answer:
          "Radimo na različitim markama kućnih aparata. Ako je aparat specifičan ili zahteva originalan deo, reći ćemo vam to pri pozivu.",
      },
      {
        question: "Da li se deo naručuje ako ga nemate?",
        answer:
          "Ako deo nije dostupan na licu mesta, dogovaramo nabavku i ponovni dolazak.",
      },
      {
        question: "Šta ako popravka nije isplativa?",
        answer:
          "Reći ćemo vam iskreno nakon pregleda. Odluka o popravci ili kupovini novog aparata je vaša.",
      },
      {
        question: "Da li dajete garanciju na popravku?",
        answer:
          "Garancija zavisi od vrste popravke i ugrađenog dela i dogovara se unapred, zajedno sa cenom.",
      },
    ],
    related: ["servis-bojlera", "vodoinstalater", "elektricar"],
    ctaTitle: "Pokvario vam se aparat?",
    ctaSubtitle: "Pozovite i opišite kvar. Majstor dolazi na adresu u Beogradu.",
  },
  {
    slug: "servis-bojlera",
    label: "Servis i zamena bojlera",
    metaTitle: "Servis i zamena bojlera Beograd",
    description:
      "Servis, popravka i zamena bojlera u Beogradu. Bojler ne greje, curi ili izbacuje osigurač? Majstor dolazi na adresu 0-24, utvrdi kvar i dogovori popravku ili zamenu.",
    h1: "Servis i zamena bojlera u Beogradu",
    intro:
      "Bojler koji ne greje vodu, curi ili izbacuje osigurač ne mora uvek da se menja. Majstor ga pregleda, utvrdi uzrok kvara i predloži popravku ili zamenu.",
    image: "/2150721537.jpg",
    imageAlt: "Majstor servisira bojler u kupatilu u Beogradu",
    works: [
      "Popravka bojlera koji ne greje vodu",
      "Zamena grejača i termostata na bojleru",
      "Otklanjanje curenja bojlera i priključaka",
      "Zamena sigurnosnog ventila",
      "Skidanje kamenca i servis bojlera",
      "Ugradnja i zamena bojlera, uključujući demontažu starog",
      "Priključenje bojlera na vodovod i struju",
      "Savet o izboru zapremine i tipa bojlera",
    ],
    sections: [
      {
        heading: "Zašto bojler prestaje da greje",
        paragraphs: [
          "Najčešći razlog je pokvaren grejač ili termostat. Kamenac se nataloži na grejaču i smanjuje njegov učinak, a vremenom može da ga i pregori. Bojler može da prestane da greje i zbog problema sa strujom, na primer ako je osigurač ispao.",
          "Ako bojler izbacuje osigurač, to je obično znak da je grejač oštećen ili da ima kvar na instalaciji. Takav bojler ne treba koristiti dok se ne pregleda.",
        ],
      },
      {
        heading: "Curenje bojlera",
        paragraphs: [
          "Ako curi priključak ili ventil, često je dovoljna zamena brtve ili ventila. Ako curi sam rezervoar, bojler se najčešće menja jer je curenje na rezervoaru znak da je metal oštećen. Ako bojler curi, zatvorite dovod vode i isključite ga sa struje, pa pozovite majstora.",
        ],
      },
      {
        heading: "Popravka ili zamena",
        paragraphs: [
          "Kod bojlera koji je star i često se kvari zamena je obično isplativija od popravke. Nakon pregleda ćemo vam reći da li je bolje popraviti ili zameniti, i kolika zapremina odgovara broju ukućana.",
        ],
      },
    ],
    steps: [
      "Opišete kvar i tip bojlera (zapremina, da li je vertikalan ili horizontalan).",
      "Dogovorimo termin i okvirnu cenu.",
      "Majstor pregleda bojler i utvrdi uzrok.",
      "Dogovorimo popravku ili zamenu, a posao počinje tek kad se složite.",
    ],
    faq: [
      {
        question: "Bojler curi, šta da radim do dolaska majstora?",
        answer:
          "Isključite bojler sa struje i zatvorite ventil za dovod hladne vode. Ako je moguće, stavite posudu ispod mesta curenja i pozovite nas.",
      },
      {
        question: "Da li ugrađujete novi bojler koji sam kupio?",
        answer:
          "Da, ugrađujemo bojler koji ste kupili, uključujući demontažu starog i priključenje na vodovod i struju.",
      },
      {
        question: "Koliko traje zamena bojlera?",
        answer:
          "Zavisi od tipa bojlera i uslova na licu mesta. Procenu dajemo pri pozivu, a tačno potvrđujemo na adresi.",
      },
      {
        question: "Da li radite i hitno, noću?",
        answer:
          "Da, dostupni smo 0-24, svakog dana, i kada bojler pusti vodu u kupatilu usred noći.",
      },
    ],
    related: ["vodoinstalater", "servis-kucnih-aparata", "elektricar"],
    ctaTitle: "Bojler ne greje ili curi?",
    ctaSubtitle: "Pozovite, majstor dolazi na adresu 0-24 u celom Beogradu.",
  },
  {
    slug: "sitne-kucne-popravke",
    label: "Sitne kućne popravke",
    metaTitle: "Sitne kućne popravke Beograd",
    description:
      "Majstor za sitne kućne popravke u Beogradu: stolarija, brave i šarke, fioke, vrata, sitne popravke u stanu i kući. Jedan poziv za sve što treba popraviti.",
    h1: "Majstor za sitne kućne popravke u Beogradu",
    intro:
      "Vrata koja se zaglavljuju, fioka koja ne ide, polica koja visi ili slavina koja kaplje: sitne popravke se nagomilaju. Jedan majstor rešava više sitnica u jednom dolasku.",
    image: "/24857.jpg",
    imageAlt: "Majstor obavlja sitne popravke u stanu u Beogradu",
    works: [
      "Podešavanje i popravka vrata, šarki i brava",
      "Popravka fioka, vođica i vrata na ormarima",
      "Sitne stolarske popravke i zamena okova",
      "Zamena brtvi i silikona u kupatilu i kuhinji",
      "Popravka slavina, sifona i kaplje na vodovodu",
      "Zamena prekidača, utičnica i sijalica",
      "Postavljanje polica, karniša i držača",
      "Učvršćivanje labavih elemenata i sitna sanacija",
    ],
    sections: [
      {
        heading: "Zašto sitne popravke ne treba odlagati",
        paragraphs: [
          "Slavina koja kaplje troši vodu i vremenom ošteti sudoperu, a silikon koji se ljušti u kupatilu propušta vlagu u zid. Labava šarka vremenom iskrivi vrata. Sitna popravka koja se odlaže često postaje veća i skuplja.",
        ],
      },
      {
        heading: "Jedan dolazak za više sitnica",
        paragraphs: [
          "Ako imate listu sitnih poslova, sakupite ih i pozovite jednom. Majstor koji radi više vrsta poslova može da ih završi u jednom dolasku, što vam štedi vreme i novac. Pošaljite nam poruku sa spiskom, pa ćemo dogovoriti termin i okvirnu cenu.",
        ],
      },
      {
        heading: "Šta radimo, a šta ne",
        paragraphs: [
          "Za većinu sitnih popravki dovoljan je jedan majstor sa osnovnim alatom. Ako se ispostavi da je potreban specijalizovan zahvat, na primer veća sanacija instalacije, reći ćemo vam to i predložiti pravi način rada.",
        ],
      },
    ],
    steps: [
      "Napravite spisak popravki i pošaljite ga porukom ili ga pročitajte telefonom.",
      "Dogovorimo termin i okvirnu cenu.",
      "Majstor sve sitnice završi u jednom dolasku.",
      "Zajedno prođete kroz stan i proverite da je sve u redu.",
    ],
    faq: [
      {
        question: "Šta se sve smatra sitnim popravkama?",
        answer:
          "To su manji poslovi u stanu ili kući: podešavanje vrata i brava, fioke, silikoni, slavine, sijalice, utičnice i polica. Ako niste sigurni, pozovite i opišite posao.",
      },
      {
        question: "Mogu li da dogovorim više popravki odjednom?",
        answer:
          "Da, i to je najpovoljniji način. Više sitnica se rešava u jednom dolasku.",
      },
      {
        question: "Da li radite subotom i nedeljom?",
        answer:
          "Da, dostupni smo svakog dana u nedelji, uključujući vikende i praznike.",
      },
      {
        question: "Da li nosite materijal sa sobom?",
        answer:
          "Nosimo alat i osnovni sitan materijal. Za poseban materijal dogovorimo unapred šta je potrebno.",
      },
    ],
    related: ["montaza-namestaja", "vesanje-polica-i-televizora", "zamena-slavina-i-baterija"],
    ctaTitle: "Imate spisak sitnih popravki?",
    ctaSubtitle: "Pozovite i dogovorite termin. Više sitnica rešavamo u jednom dolasku.",
  },
  {
    slug: "montaza-lustera-i-rasvete",
    label: "Montaža lustera i rasvete",
    metaTitle: "Montaža lustera i rasvete Beograd",
    description:
      "Montaža lustera, plafonjera, led traka, spot rasvete i zidnih lampi u Beogradu. Bezbedno priključenje, provera instalacije i uredan rad na vašoj adresi.",
    h1: "Montaža lustera i rasvete u Beogradu",
    intro:
      "Luster, plafonjera ili spot rasveta moraju da budu pravilno priključeni i dobro učvršćeni. Električar ih montira bezbedno i proveri instalaciju pre nego što ode.",
    image: "/2204.jpg",
    imageAlt: "Električar montira luster na plafonu u stanu u Beogradu",
    works: [
      "Montaža lustera i visećih svetiljki",
      "Postavljanje plafonjera i zidnih lampi",
      "Ugradnja spot rasvete u plafon",
      "Postavljanje led traka sa napajanjem",
      "Zamena sijalica, grla i prekidača",
      "Povezivanje svetiljki na višestruke prekidače",
      "Zamena dotrajalih svetiljki novim",
      "Provera ispravnosti instalacije pre priključenja",
    ],
    sections: [
      {
        heading: "Zašto luster treba da montira električar",
        paragraphs: [
          "Luster visi sa plafona i mora da bude pravilno učvršćen, a priključak na struju mora da bude izvršen na pravi način. Pogrešno povezan ili slabo zakačen luster može da izazove kratak spoj, a težak luster da padne.",
        ],
      },
      {
        heading: "Spot rasveta i led trake",
        paragraphs: [
          "Za ugradnju spot rasvete u gips-karton ili spuštene plafone potrebna je pravilna rupa i dovoljno prostora za napajanje. Led trake traže odgovarajući napajač pravih snaga, jer preopterećen napajač pregoreva ili se greje. Savetujemo izbor i povezujemo sve na bezbedan način.",
        ],
      },
      {
        heading: "Pre montaže",
        paragraphs: [
          "Isključujemo struju na osiguraču i proveravamo da napona nema. Ako instalacija pokaže nedostatke, na primer nedostaje uzemljenje ili su žice dotrajale, reći ćemo vam i predložiti rešenje, a ne priključiti svetiljku preko problema.",
        ],
      },
    ],
    steps: [
      "Opišete šta treba montirati (vrsta rasvete, broj komada, visina plafona).",
      "Dogovorimo termin i okvirnu cenu.",
      "Električar isključi struju, montira rasvetu i priključi je.",
      "Proverimo rad rasvete i prekidača i ostavimo uredan prostor.",
    ],
    faq: [
      {
        question: "Da li montirate luster koji sam kupio?",
        answer:
          "Da, montiramo luster koji ste sami kupili, kao i druge svetiljke.",
      },
      {
        question: "Možete li da dodate novi prekidač ili da promenite postojeći?",
        answer:
          "Da, menjamo prekidače i povezujemo svetiljke na jednostruke i višestruke prekidače.",
      },
      {
        question: "Šta ako luster nema odgovarajući nosač na plafonu?",
        answer:
          "Postavljamo odgovarajući nosač, prilagođen težini lustera i tipu plafona.",
      },
      {
        question: "Da li radite i uveče i vikendom?",
        answer:
          "Da, dostupni smo svakog dana, uključujući večeri, vikende i praznike.",
      },
    ],
    related: ["elektricar", "sitne-kucne-popravke", "vesanje-polica-i-televizora"],
    ctaTitle: "Treba vam montaža lustera?",
    ctaSubtitle: "Pozovite i dogovorite termin. Električar dolazi na adresu.",
  },
  {
    slug: "zamena-slavina-i-baterija",
    label: "Zamena slavina i baterija",
    metaTitle: "Zamena slavine i baterije Beograd",
    description:
      "Zamena slavina, baterija za sudoperu, lavabo i kadu u Beogradu. Slavina kaplje ili curi? Majstor menja bateriju, sifon i creva na vašoj adresi, uredno i bez poplave.",
    h1: "Zamena slavina i baterija u Beogradu",
    intro:
      "Slavina koja kaplje, baterija koja se ne zatvara ili dotrajala baterija: majstor je menja za kratko vreme, uredno i bez izlivene vode u kuhinji ili kupatilu.",
    image: "/2150721537.jpg",
    imageAlt: "Majstor menja bateriju na sudoperi u Beogradu",
    works: [
      "Zamena baterije za sudoperu",
      "Zamena baterije za lavabo i bide",
      "Zamena baterije za kadu i tuš",
      "Zamena ugaonih ventila i creva",
      "Popravka slavine koja kaplje (zamena brtvi i kertridža)",
      "Zamena sifona ispod sudopere i lavaboa",
      "Montaža baterije koju ste sami kupili",
      "Zamena tuš ruže i držača",
    ],
    sections: [
      {
        heading: "Kaplje slavina: popravka ili zamena",
        paragraphs: [
          "Slavina koja kaplje često može da se popravi zamenom brtve ili kertridža, što je jeftinije od nove baterije. Ako je baterija stara, prekrivena kamencem ili oštećena, zamena je trajnije rešenje. Majstor pregleda slavinu i kaže vam šta se isplati.",
        ],
      },
      {
        heading: "Kamenac i dotrajala creva",
        paragraphs: [
          "Kamenac se vremenom taloži u slavinama i na perlatoru, a protok vode se smanjuje. Zamena dotrajalih creva je jednako važna: pukla creva ispod sudopere su čest uzrok poplava u kuhinjama, pa ih je dobro menjati kada se baterija već menja.",
        ],
      },
      {
        heading: "Šta treba znati pre zamene",
        paragraphs: [
          "Ako ste sami kupili bateriju, proverite da odgovara priključcima (razmak, dužina creva). Ako niste sigurni koju bateriju da kupite, pozovite nas pre kupovine. Pre rada zatvaramo dovod vode kod ugaonog ventila ili na glavnom ventilu, a ako ventil ne radi, zamenimo i njega.",
        ],
      },
    ],
    steps: [
      "Opišete gde je slavina (sudopera, lavabo, kada) i šta se dešava.",
      "Dogovorimo termin i okvirnu cenu.",
      "Majstor zatvori vodu, skine staru bateriju i ugradi novu.",
      "Proverimo da ništa ne curi i da voda pravilno teče.",
    ],
    faq: [
      {
        question: "Da li menjate bateriju koju sam sam kupio?",
        answer:
          "Da, ugrađujemo bateriju koju ste kupili. Ako vam treba savet pre kupovine, pozovite nas.",
      },
      {
        question: "Šta ako ugaoni ventil ne zatvara vodu?",
        answer:
          "Ugaoni ventil menjamo zajedno sa baterijom. Ako ne postoji ventil, zatvaramo vodu na glavnom ventilu.",
      },
      {
        question: "Koliko traje zamena baterije?",
        answer:
          "Zavisi od mesta i stanja instalacije. Za sudoperu i lavabo obično kratko, a procenu dajemo pri pozivu.",
      },
      {
        question: "Da li se slavina koja kaplje uvek menja?",
        answer:
          "Ne, često je dovoljna zamena brtve ili kertridža. Pregledamo je i kažemo šta je isplativije.",
      },
    ],
    related: ["vodoinstalater", "popravka-vodokotlica", "odgusenje-kanalizacije"],
    ctaTitle: "Slavina kaplje ili curi?",
    ctaSubtitle: "Pozovite, vodoinstalater dolazi na adresu 0-24 u celom Beogradu.",
  },
  {
    slug: "popravka-vodokotlica",
    label: "Popravka vodokotlića",
    metaTitle: "Popravka i zamena vodokotlića Beograd",
    description:
      "Popravka i zamena vodokotlića u Beogradu: WC šolja stalno pušta vodu, ne puni se ili curi. Majstor dolazi na adresu, menja mehanizam ili ceo vodokotlić.",
    h1: "Popravka i zamena vodokotlića u Beogradu",
    intro:
      "Vodokotlić koji neprekidno pušta vodu, ne puni se ili curi po podu troši vodu i novac. Najčešće je kvar u mehanizmu i rešava se brzo.",
    image: "/2150721537.jpg",
    imageAlt: "Majstor popravlja vodokotlić u kupatilu u Beogradu",
    works: [
      "Popravka vodokotlića koji stalno pušta vodu",
      "Zamena plovka i ventila za punjenje",
      "Zamena ispusnog mehanizma i dugmeta",
      "Otklanjanje curenja vodokotlića i priključaka",
      "Zamena creva i ventila za dovod vode",
      "Zamena kompletnog vodokotlića",
      "Popravka i zamena WC daske i veza",
      "Podešavanje nivoa vode u vodokotliću",
    ],
    sections: [
      {
        heading: "Zašto vodokotlić stalno pušta vodu",
        paragraphs: [
          "Najčešći uzrok je dotrajala gumena brtva na ispustu, koja ne zaptiva do kraja, ili plovak koji je loše podešen pa voda stalno dolazi. Neprekidno kapanje ili žubor ne izgleda mnogo, ali se na računu za vodu primeti, jer se tokom meseca izgubi veliki broj litara.",
        ],
      },
      {
        heading: "Vodokotlić se ne puni ili se sporo puni",
        paragraphs: [
          "Uzrok može da bude zapušen ventil za punjenje, zatvoren ugaoni ventil ili kamenac. Često se mehanizam čisti ili menja, što je brz posao. Ako je vodokotlić veoma star ili napukao, zamena je bolje rešenje od više popravki.",
        ],
      },
      {
        heading: "Curenje po podu",
        paragraphs: [
          "Ako voda curi sa spoja ispod ili iza vodokotlića, razlog je najčešće dotrajala brtva ili crevo. Ne ostavljajte ga, jer vlaga prodire u pod i zid. Zatvorite ugaoni ventil i pozovite majstora.",
        ],
      },
    ],
    steps: [
      "Opišete kvar (stalno pušta, ne puni se, curi) i tip vodokotlića ako znate.",
      "Dogovorimo termin i okvirnu cenu.",
      "Majstor utvrdi uzrok i popravi ili zameni mehanizam.",
      "Proverimo da se vodokotlić puni, ispira i da ništa ne curi.",
    ],
    faq: [
      {
        question: "Vodokotlić stalno pušta vodu, može li to da sačeka?",
        answer:
          "Može kratko, ali je bolje popraviti ga odmah jer vam voda neprekidno odlazi. Do dolaska majstora zatvorite ugaoni ventil iza šolje.",
      },
      {
        question: "Da li menjate samo mehanizam ili ceo vodokotlić?",
        answer:
          "Radimo oba. Najčešće je dovoljna zamena mehanizma, a ceo vodokotlić menjamo kada je oštećen ili star.",
      },
      {
        question: "Da li vodokotlić može da se popravi ako je ugrađen u zid?",
        answer:
          "Da, ugradni vodokotlići imaju mehanizam kome se pristupa kroz taster. Procenu dajemo pri pozivu.",
      },
      {
        question: "Da li dolazite noću ako vodokotlić pusti vodu?",
        answer:
          "Da, dostupni smo 0-24, svakog dana u nedelji.",
      },
    ],
    related: ["vodoinstalater", "zamena-slavina-i-baterija", "odgusenje-kanalizacije"],
    ctaTitle: "Vodokotlić pušta vodu?",
    ctaSubtitle: "Pozovite, vodoinstalater dolazi na adresu 0-24 u celom Beogradu.",
  },
];

export function getExtraService(slug: string): ExtraService | undefined {
  return EXTRA_SERVICES.find((s) => s.slug === slug);
}
