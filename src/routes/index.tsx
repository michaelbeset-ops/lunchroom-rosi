import { createFileRoute, Link } from "@tanstack/react-router";
import { feestdagen, feestdagenActief } from "@/data/openingstijden";
import { useRef } from "react";
/* Herofoto uit de aanlevering: roze pioenrozen met "Gezelligheid in
   Monster" in handschrift (aanlevering/Homepage foto 1). */
import heroImg from "@/assets/hero-gezelligheid.webp";
import pioenrozen from "@/assets/pioenrozen.webp";
import heroTekst from "@/assets/hero-tekst.png";
import etenBowl from "@/assets/eten-bowl.webp";
import etenBroodje from "@/assets/eten-broodje.webp";
import drankjeBank from "@/assets/instagram/drankje-bank.webp";
import cheesecake from "@/assets/instagram/cheesecake-citroen.webp";
import proost from "@/assets/instagram/proost.webp";
import { Reveal } from "@/components/site/Reveal";
import { RosiMedaillon, RosiRoos } from "@/components/site/RosiMark";
import { InstagramFeed } from "@/components/site/InstagramFeed";
import { ContactBlok } from "@/components/site/ContactBlok";
import { special } from "@/data/special";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Lunchroom Rosí | Koffie, lunch & wine nights in Monster" },
      {
        name: "description",
        content:
          "Gezelligheid in Monster, verse koffie, huisgemaakte lunch, koekjes en gebak uit eigen oven en wine nights. Molenstraat 35, dinsdag t/m zondag open.",
      },
      { property: "og:title", content: "Lunchroom Rosí | Koffie, lunch & wine nights in Monster" },
      {
        property: "og:description",
        content:
          "Gezelligheid in Monster, verse koffie, huisgemaakte lunch, gebak uit eigen oven en wine nights.",
      },
      { property: "og:url", content: "https://lunchroomrosi.nl/" },
    ],
    links: [
      { rel: "canonical", href: "https://lunchroomrosi.nl/" },
      /* Herofoto's alvast ophalen, per schermformaat */
      { rel: "preload", as: "image", href: heroImg, media: "(min-width: 768px)" },
      { rel: "preload", as: "image", href: pioenrozen, media: "(max-width: 767px)" },
    ],
  }),
  component: HomePage,
});

const btnQuiet =
  "inline-flex items-center rounded-full border border-primary/30 bg-card px-7 py-3.5 text-sm font-medium text-foreground transition-colors hover:border-primary hover:text-primary";

function HeroBlok() {
  return (
    <div className="relative z-10 ml-auto w-[84%] md:w-[min(560px,42vw)]">
      <RosiMedaillon
        licht
        className="absolute -top-[72px] right-4 z-20 w-[84px] md:-top-16 md:right-8 md:w-[116px]"
      />
      <div className="schulprand" aria-hidden="true" />
      <div className="hero-reveal bg-[color:var(--olive-deep)] px-4 pt-4 pb-4 text-[color:var(--cream)] md:px-9 md:pt-6 md:pb-7">
        <h1 className="font-script text-[clamp(1rem,3.6vw,2.1rem)] leading-[1.45] font-normal tracking-normal whitespace-nowrap md:whitespace-normal md:max-w-[12em]">
          Koffie, lunch &amp; wine nights.
        </h1>
        <p className="mt-1.5 max-w-md text-[0.85rem] leading-snug text-[color:var(--cream)] md:mt-2 md:text-[0.95rem] md:leading-relaxed">
          Vers en huisgemaakt, midden in Monster. Reserveren kan met een berichtje via Instagram,
          binnenlopen mag altijd.
        </p>
        <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2 md:mt-4 md:gap-x-6 md:gap-y-3">
          <a
            href="https://ig.me/m/lunchroomrosi"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center rounded-full bg-aperol px-5 py-2.5 text-sm font-semibold text-[color:var(--cream)] transition-colors hover:bg-[color:var(--terracotta-deep)] md:px-6 md:py-3"
          >
            Reserveer via Instagram
          </a>
          <Link
            to="/menu"
            className="text-sm font-semibold text-[color:var(--cream)] underline decoration-[color:var(--cream)]/60 decoration-2 underline-offset-[5px] transition-colors hover:decoration-[color:var(--cream)]"
          >
            Bekijk de kaart
          </Link>
        </div>
        {feestdagenActief() && (
          <p className="mt-3 rounded-xl bg-[color:var(--cream)]/12 px-3.5 py-2 text-[0.8rem] leading-snug text-[color:var(--cream)] md:mt-4 md:text-sm">
            <span className="font-semibold">{feestdagen.kop}:</span> {feestdagen.tekst}
          </p>
        )}
        <p className="mt-3 border-t border-[color:var(--cream)]/20 pt-2.5 text-[0.8rem] tracking-wide text-[color:var(--cream)] md:mt-4 md:pt-3 md:text-sm">
          Molenstraat 35, Monster &middot; di t/m zo open
        </p>
      </div>
    </div>
  );
}

const navVerloop = (
  <div
    aria-hidden="true"
    className="absolute inset-x-0 top-0 h-36 bg-gradient-to-b from-[color:var(--shadow)]/55 via-[color:var(--shadow)]/20 to-transparent"
  />
);

function Hero() {
  return (
    <section className="relative -mt-16 flex min-h-svh flex-col justify-end overflow-hidden">
      <div className="absolute inset-0">
        {/* Eén <picture>: desktop de aangeleverde foto met tekst, mobiel de
            losse pioenrozen. Zo laadt de browser maar één van de twee. */}
        <picture>
          <source media="(min-width: 768px)" srcSet={heroImg} width={2560} height={1440} />
          <img
            src={pioenrozen}
            alt="Roze pioenrozen met de tekst Gezelligheid in Monster"
            width={1100}
            height={1648}
            fetchPriority="high"
            className="hero-foto absolute inset-0 h-full w-full object-cover object-[50%_35%] md:object-[50%_40%]"
          />
        </picture>
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[color:var(--shadow)]/25 md:hidden"
        />
        {/* Mobiel: dezelfde letters als op desktop, uitgesneden uit de herofoto */}
        <img
          src={heroTekst}
          alt=""
          aria-hidden="true"
          width={1159}
          height={457}
          className="hero-tekst absolute top-[24%] left-1/2 w-[82%] max-w-[420px] -translate-x-1/2 md:hidden"
        />
      </div>
      <HeroBlok />
    </section>
  );
}

function HomePage() {
  return (
    <>
      {/* Hero: desktop de pioenrozenfoto met "Gezelligheid in Monster", mobiel
          de losse pioenrozen met de tekst eroverheen; groen tekstvlak rechtsonder */}
      <Hero />

      {/* Welkom: verhaal, beloftes en de fotocollage */}
      <section
        id="verhaal"
        className="container-prose grid scroll-mt-20 gap-14 py-20 pb-28 md:grid-cols-[6fr_5fr] md:gap-16 md:py-28"
      >
        <Reveal>
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-primary">
            welkom bij Rosí
          </p>
          <h2 className="mt-3 font-script font-normal tracking-normal text-[1.9rem] leading-[1.5] text-primary sm:text-[2.6rem]">
            Jouw plek voor koffie, lunch en meer.
          </h2>
          <div className="mt-7 max-w-md space-y-4 text-base leading-relaxed text-foreground">
            <p>
              Rosí begon als de droom van Fay, toen dit pand vrijkwam, kwam alles samen en opende ze
              op Koningsdag de deuren. Inmiddels staat hier een team van allemaal vrouwen.
            </p>
            <p>Bij Lunchroom Rosí draait het om gezelligheid, samenkomen en genieten.</p>
          </div>
          <ul className="mt-7 max-w-md space-y-3 text-[0.95rem] text-foreground">
            {[
              "Koekjes en gebak uit onze eigen oven",
              "Van de eerste koffie tot de laatste wine night",
              "Dinsdag t/m zondag open, reserveren via Instagram",
            ].map((punt) => (
              <li key={punt} className="flex items-center gap-3">
                <RosiRoos className="h-7 w-auto flex-none text-[color:var(--terracotta)]" />
                {punt}
              </li>
            ))}
          </ul>
          <Link
            to="/ons-verhaal"
            className="mt-8 inline-flex text-sm font-semibold text-primary underline decoration-primary/50 hover:decoration-primary decoration-2 underline-offset-[5px] transition-colors hover:opacity-75"
          >
            Lees hoe het allemaal begon
          </Link>
        </Reveal>

        {/* Collage uit de briefing: twee gerechten die elkaar overlappen. Elke
            foto in een afgerond kader met een donkere achtergrond, zodat een
            eventueel haarlijntje langs de rand nooit licht oplicht. */}
        <Reveal delay={120} className="relative mx-auto w-full max-w-[520px] self-center">
          <div className="photo-soft relative aspect-[4/5] w-[62%] overflow-hidden bg-[color:var(--shadow)]">
            <img
              src={etenBowl}
              alt="Een salade in een schaaltje, er wordt een kroket bij gepakt, met een glas wijn"
              loading="lazy"
              decoding="async"
              width={900}
              height={1350}
              className="block h-full w-full object-cover"
            />
          </div>
          <div className="photo-soft relative -mt-[45%] ml-auto aspect-[4/5] w-[62%] overflow-hidden bg-[color:var(--shadow)]">
            <img
              src={etenBroodje}
              alt="Een belegd broodje dat wordt aangesneden, met een matcha latte ernaast"
              loading="lazy"
              decoding="async"
              width={900}
              height={1350}
              className="block h-full w-full object-cover"
            />
          </div>
        </Reveal>
      </section>

      {/* Uitgelicht: de maandspecial, elke maand nieuw via src/data/special.ts */}
      <section className="bg-[color:var(--blush)]/45">
        <div className="container-prose grid items-center gap-12 py-16 md:grid-cols-[6fr_5fr] md:gap-16 md:py-24">
          <Reveal>
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-primary">
              Uitgelicht &middot; {special.maand}
            </p>
            <h2 className="mt-3 font-script font-normal tracking-normal text-[1.9rem] leading-[1.5] text-primary sm:text-[2.6rem]">
              {special.titel}.
            </h2>
            <p className="mt-6 max-w-lg text-lg font-semibold text-primary">{special.ondertitel}</p>
            <p className="mt-4 max-w-lg leading-relaxed text-foreground">{special.tekst}</p>

            <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-3">
              <a
                href={special.videoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center rounded-full bg-aperol px-7 py-3.5 text-sm font-semibold text-[color:var(--cream)] transition-colors hover:bg-[color:var(--terracotta-deep)]"
              >
                Bekijk op Instagram
              </a>
              <Link
                to="/menu"
                className="text-sm font-semibold text-primary underline decoration-primary/50 decoration-2 underline-offset-[5px] transition-colors hover:opacity-75 hover:decoration-primary"
              >
                Bekijk de hele kaart
              </Link>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <img
              src={special.foto}
              alt={special.fotoAlt}
              loading="lazy"
              decoding="async"
              width={900}
              height={1125}
              className="photo-soft mx-auto w-full max-w-[440px]"
            />
          </Reveal>
        </div>
      </section>

      <InstagramFeed />

      <Reviews />

      <ContactBlok />
    </>
  );
}

const reviews = [
  {
    tekst:
      "Heerlijk broodje gehad, er is echt zorg aan besteed. Mooi opgemaakt en smaakte top. Leuk personeel, gezellig praatje aan tafel.",
    naam: "Ellen",
  },
  {
    tekst:
      "Prachtige zaak met een heel fijne sfeer, aan elk detail is aandacht besteed. We bestelden een lunch om te delen, supersmakelijk en mooi opgemaakt.",
    naam: "Marjon & Kees",
  },
  {
    tekst:
      "Een mooie aanvulling voor het dorp. Lekker gevarieerde kaart, voor ieder wat wils. En het terras is heerlijk vanaf de middag.",
    naam: "Marvin",
  },
  {
    tekst:
      "Wat een aanwinst! Eindelijk een plek voor heerlijke thee, een echte matcha en arretjescake erbij, mooi gepresenteerd.",
    naam: "Gitta",
  },
  {
    tekst:
      "Superleuke, gezellige lunchroom met een heel vriendelijke eigenaresse en lieve meiden in de bediening. Heerlijke broodjes.",
    naam: "Christiny",
  },
  {
    tekst:
      "Op de openingsdag heerlijke koffie en appeltaart gehad. Mooi ingericht en supervriendelijk personeel. Wij komen zeker terug.",
    naam: "Martin",
  },
  {
    tekst:
      "Gisteren langs geweest, het eten was heerlijk, de koffie en matcha top (ook om mee te nemen) en het personeel vriendelijk. En 's middags zit je buiten in het zonnetje.",
    naam: "",
  },
  {
    tekst:
      "Geweldig! Een fantastische aanwinst voor Monster. De kaart is verrassend en het eten erg goed. Een aanrader!",
    naam: "",
  },
  {
    tekst: "Supergezellig en heerlijk eten, dikke aanrader.",
    naam: "",
  },
];

function Reviews() {
  const baan = useRef<HTMLUListElement>(null);

  function schuif(richting: number) {
    const el = baan.current;
    if (!el) return;
    const kaart = el.firstElementChild as HTMLElement | null;
    el.scrollBy({ left: richting * ((kaart?.clientWidth ?? 340) + 24), behavior: "smooth" });
  }

  return (
    <section className="py-20 md:py-24">
      <div className="container-prose flex flex-wrap items-end justify-between gap-x-8 gap-y-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-primary">
            lieve woorden
          </p>
          <h2 className="mt-3 font-script font-normal tracking-normal text-[1.9rem] leading-[1.5] text-primary sm:text-[2.6rem]">
            Wat gasten zeggen.
          </h2>
        </div>
        <div className="hidden gap-2 md:flex">
          <button
            type="button"
            onClick={() => schuif(-1)}
            aria-label="Vorige reviews"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-primary/30 text-foreground transition-colors hover:border-primary hover:text-primary"
          >
            <svg
              viewBox="0 0 16 16"
              width="15"
              height="15"
              aria-hidden="true"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M10 3 5 8l5 5" />
            </svg>
          </button>
          <button
            type="button"
            onClick={() => schuif(1)}
            aria-label="Volgende reviews"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-primary/30 text-foreground transition-colors hover:border-primary hover:text-primary"
          >
            <svg
              viewBox="0 0 16 16"
              width="15"
              height="15"
              aria-hidden="true"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="m6 3 5 5-5 5" />
            </svg>
          </button>
        </div>
      </div>

      <ul
        ref={baan}
        className="geen-scrollbalk review-baan mt-10 flex snap-x snap-mandatory gap-6 overflow-x-auto scroll-smooth"
      >
        {reviews.map((review) => (
          <li key={review.naam} className="w-[82%] max-w-[360px] flex-none snap-start sm:w-[360px]">
            <figure className="flex h-full flex-col rounded-3xl bg-card p-8">
              <div className="text-primary" role="img" aria-label="Vijf van de vijf sterren">
                {"\u2605\u2605\u2605\u2605\u2605"}
              </div>
              <blockquote className="mt-4 flex-1 font-serif text-lg leading-relaxed text-foreground">
                {review.tekst}
              </blockquote>
              <figcaption className="mt-4 text-sm text-foreground">
                {review.naam} &middot; via Google
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>

      <p className="container-prose mt-8 text-sm">
        <a
          href="https://www.google.com/maps/search/Lunchroom+Ros%C3%AD+Monster"
          target="_blank"
          rel="noopener noreferrer"
          className="font-semibold text-foreground underline decoration-primary decoration-2 underline-offset-[5px] transition-colors hover:text-primary"
        >
          Lees alle 22 reviews op Google
        </a>
      </p>
    </section>
  );
}
