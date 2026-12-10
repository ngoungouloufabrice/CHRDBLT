"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  PAD,
  h2Cls,
  Arrow,
  TextLink,
  Header,
  Footer,
  StickyBar,
} from "./components";

const unites = [
  {
    titre: "Médecine générale",
    href: "/nos-specialites/medecine-generale",
    img: "",
    desc: "Consultations médicales de premier recours, suivi des pathologies courantes et orientation vers les soins spécialisés.",
  },
  {
    titre: "Maternité",
    href: "/nos-specialites/maternite",
    img: "",
    desc: "Accompagnement de la grossesse, suivi prénatal, accouchement et soins postnatals pour la mère et le nouveau-né.",
  },
  {
    titre: "Pédiatrie",
    href: "/nos-specialites/pediatrie",
    img: "",
    desc: "Suivi médical du nourrisson, de l’enfant et de l’adolescent dans un cadre attentif et rassurant pour les familles.",
  },
  {
    titre: "Urgences",
    href: "/nos-specialites/urgences",
    img: "",
    desc: "Accueil, évaluation rapide et orientation des situations médicales urgentes nécessitant une prise en charge prioritaire.",
  },
];

const actualites = [

];


/* ---------- petits utilitaires ---------- */
function Heart() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 21s-7.5-4.6-9.6-9.2C.9 8.4 2.7 5 6.1 5c2 0 3.3 1.1 3.9 2.3C10.6 6.1 11.9 5 13.9 5c3.4 0 5.2 3.4 3.7 6.8C19.5 16.4 12 21 12 21z" />
    </svg>
  );
}

/* bouton plein / contour (16px, 12px 30px, radius 4) */
const btnFilled =
  "flex items-center justify-center rounded-[4px] border border-brand bg-brand px-[30px] py-[12px] text-[16px] leading-[24px] font-normal text-white transition-all duration-200 hover:border-brand-dark hover:bg-brand-dark";
const btnOutline =
  "flex items-center justify-center rounded-[4px] border border-brand bg-white px-[30px] py-[12px] text-[16px] leading-[24px] font-normal text-brand transition-all duration-200 hover:bg-brand hover:text-white";

/* ---------- Hero + bloc liens ---------- */
function Hero() {
  return (
    <div className="relative h-[300px] w-full md:h-[800px]">
      <Image
        src="/hospital-hero.jpeg"
        alt="hero"
        fill
        priority
        sizes="100vw"
        className="object-cover"
      />

      <div className="absolute left-[103px] top-1/2 w-full max-w-[760px] -translate-y-1/2 text-[50px] leading-[56px] font-light text-white max-[1280px]:left-1/2 max-[1280px]:max-w-[calc(100vw-15px)] max-[1280px]:-translate-x-1/2 max-[1280px]:text-center max-md:left-1/2 max-md:px-[15px] max-md:text-[30px] max-md:leading-[36px]">
        Le Centre Hospitalier Régional de Tchibanga vous accueille
      </div>
    </div>
  );
}

function LinksBlock() {
  const [open, setOpen] = useState(false);
  return (
    <div className="relative -top-[36px] mx-auto mb-[30px] w-[calc(100%-30px)] bg-white px-[60px] py-[30px] shadow-[0_0_5px_rgba(0,0,0,.1)] md:-top-[96px] md:mb-0 md:w-[calc(100%-206px)] md:px-[100px] md:py-[60px] max-[375px]:w-full max-[375px]:px-[15px] max-[375px]:shadow-none">
      <h2 className="m-0 mb-[20px] text-[18px] leading-[1.4] font-light uppercase text-navy">
        Bienvenue au Centre Hospitalier Régional de Tchibanga
      </h2>

      <div className="mb-[23px]">
        <ul className="m-0 flex list-none flex-col p-0 min-[1281px]:flex-row">
          <li className="relative m-0 mb-[15px] p-0 min-[1281px]:mb-0 min-[1281px]:mr-[4.1667%] min-[1281px]:flex-auto">
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              className={`${btnFilled} w-full cursor-pointer`}
            >
              Prendre rendez-vous
              <Arrow size={24} className="ml-[5px] mt-[1px]" />
            </button>
            {open && (
              <div className="absolute left-0 top-[60px] z-10 w-[100vw] max-w-[460px] rounded-[4px] bg-white p-[30px] text-left shadow-[0_0_5px_rgba(0,0,0,.1)]">
                <div className="-mx-[30px] -mt-[30px] mb-[20px] bg-soft p-[20px] text-[13px] leading-[15px] uppercase text-navy">
                  Prendre rendez-vous
                </div>
                <a
                  href="https://bit.ly/doctolibahp"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block border-b border-line pb-[20px] text-[16px] font-normal text-navy hover:text-brand"
                >
                  En ligne – pour une consultation
                </a>
                {/* <a
                  href="tel:+33146412525"
                  className="block border-b border-line py-[20px] text-[16px] font-normal text-navy hover:text-brand"
                >
                  Par téléphone <span className="block font-light text-muted">+33 1 46 41 25 25</span>
                </a>
                <a
                  href="/contact?sujet=callcenter%40ahparis.org"
                  className="block pt-[20px] text-[16px] font-normal text-navy hover:text-brand"
                >
                  Par email
                </a> */}
              </div>
            )}
          </li>
          <li className="m-0 mb-[15px] p-0 min-[1281px]:mb-0 min-[1281px]:mr-[4.1667%] min-[1281px]:flex-auto">
            <a href="/trouver-un-medecin" className={btnOutline}>
              Voir la liste des médecins
              <Arrow size={24} className="ml-[5px] mt-[1px]" />
            </a>
          </li>
        </ul>
      </div>
    </div>
  );
}

/* ---------- Qui sommes-nous ? (texte à gauche, image à droite) ---------- */
const quiSommesNousItems = [
  {
    titre: "Rôle dans le système sanitaire régional",
    desc: "Structure de référence provinciale contribuant à la continuité et à l'orientation des parcours de soins à Tchibanga et dans la Nyanga.",
  },
  {
    titre: "Mission de prise en charge des populations",
    desc: "Accueil des usagers avec écoute, dignité et sens du service public hospitalier, au bénéfice des habitants de la commune et des localités environnantes.",
  },
  {
    titre: "Engagement pour la qualité des soins",
    desc: "Amélioration constante des conditions d'accueil, de sécurité et d'information des patients au sein d'un portail clair et fiable.",
  },
];

function QuiSommesNous() {
  return (
    <section
      id="qui-sommes-nous"
      className="relative my-[60px] flex flex-col bg-soft py-[40px] md:my-[100px] md:flex-row md:items-center md:py-[80px] md:pl-[103px]"
    >
      {/* Bande blanche à droite sur desktop pour l'effet décalé */}
      <div className="pointer-events-none absolute right-0 top-0 hidden h-full w-[22.455%] bg-white md:block" />

      {/* Contenu texte à gauche */}
      <div className="relative z-[1] mb-[30px] w-full px-[15px] md:mb-0 md:mr-[50px] md:w-[48.276%] md:px-0">
        <h2 className={`${h2Cls} mb-[24px] md:mb-[36px]`}>Qui sommes-nous ?</h2>

        <p className="mb-[28px] text-[16px] leading-[24px] font-light text-body md:mb-[36px]">
          Le Centre Hospitalier Régional de Tchibanga (CHRT) est un établissement public de santé
          situé à Tchibanga, chef-lieu de la province de la Nyanga, au Gabon. Il occupe une place
          structurante dans l&apos;offre de soins régionale.
        </p>

        {quiSommesNousItems.map((item) => (
          <div key={item.titre} className="mb-[24px] md:mb-[32px]">
            <h3 className="m-0 mb-[8px] text-[20px] leading-[26px] font-normal normal-case text-navy">
              {item.titre}
            </h3>
            <p className="m-0 text-[16px] leading-[24px] font-light text-body">
              {item.desc}
            </p>
          </div>
        ))}

        <div className="mt-[10px]">
          <TextLink href="/qui-sommes-nous">En savoir plus</TextLink>
        </div>
      </div>

      {/* Image à droite */}
      <div className="relative z-[1] h-[300px] w-full overflow-hidden px-[15px] md:h-[560px] md:w-[48.276%] md:px-0">
        <Image
          src="/Environnement.jpeg"
          alt="Centre Hospitalier Régional de Tchibanga"
          fill
          sizes="(max-width: 768px) 100vw, 48vw"
          className="object-cover"
        />
      </div>
    </section>
  );
}
/* ---------- Pourquoi nous choisir ---------- */
const pourquoiChrt = [
  {
    titre: "Un plateau technique modernisé",
    desc: "Doté d'équipements de diagnostic performants, dont un scanner de pointe, un laboratoire d'analyses et un bloc opératoire fonctionnel, l'hôpital assure une prise en charge rapide et précise sur place.",
  },
  {
    titre: "Une équipe pluridisciplinaire dévouée",
    desc: "Nos médecins spécialistes, généralistes, infirmiers et sages-femmes travaillent en synergie dans des services clés : maternité, pédiatrie, gynécologie, chirurgie et médecine générale.",
  },
  {
    titre: "Des soins de proximité et d'urgence 24h/24",
    desc: "Situé à Mavoundi, notre établissement garantit une continuité des soins de jour comme de nuit, évitant ainsi aux familles les déplacements coûteux et éprouvants vers d'autres provinces.",
  },
  {
    titre: "Une prise en charge accessible à tous",
    desc: "En tant qu'établissement public de référence, nous facilitons l'accès aux soins pour tous les assurés (notamment CNAMGS) et veillons à un accueil humain, respectueux et à l'écoute de chaque patient.",
  },
];

function About() {
  return (
    <section
      className={`relative mb-[60px] flex items-start bg-soft py-[60px] md:mb-[100px] md:py-[100px] ${PAD}`}
    >
      <div className="absolute left-0 top-0 hidden h-full w-[22.455%] bg-white md:block" />
      <div className="relative z-[1] mr-[40px] hidden h-[680px] w-[48.276%] shrink-0 overflow-hidden md:sticky md:top-[100px] md:block">
        <Image
          src="/pourquoi.jpg"
          alt="Centre Hospitalier Régional Dr Benjamin-Ngoubou"
          fill
          sizes="(max-width: 768px) 100vw, 48vw"
          className="object-cover"
        />
      </div>
      <div className="relative z-[1] w-full md:w-[48.276%]">
        <h2 className={`${h2Cls} mb-[20px] md:mb-[24px]`}>Pourquoi nous choisir ?</h2>
        <p className="mb-[32px] text-[16px] leading-[24px] font-light text-body md:mb-[44px]">
          Structure sanitaire de référence de la province de la Nyanga, le Centre Hospitalier
          Régional Dr Benjamin-Ngoubou s&apos;engage au quotidien pour offrir aux populations de
          Tchibanga et des environs des soins accessibles, sécurisés et de qualité, sans avoir à
          parcourir de longues distances.
        </p>

        {pourquoiChrt.map((p) => (
          <div key={p.titre} className="mb-[28px] md:mb-[40px]">
            <h3 className="m-0 mb-[8px] text-[20px] leading-[26px] font-normal normal-case text-navy">
              {p.titre}
            </h3>
            <div className="mb-[10px] text-[16px] leading-[24px] font-light text-body">
              {p.desc}
            </div>
            <TextLink href={p.href}>En savoir plus</TextLink>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ---------- Offre de soin (carrousel) ---------- */
function Units() {
  const ref = useRef(null);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);

  const update = () => {
    const el = ref.current;
    if (!el) return;
    setAtStart(el.scrollLeft <= 2);
    setAtEnd(el.scrollLeft + el.clientWidth >= el.scrollWidth - 2);
  };

  useEffect(() => {
    update();
  }, []);

  const go = (dir) =>
    ref.current?.scrollBy({ left: dir * 372, behavior: "smooth" });

  return (
    <section className={`mb-[60px] md:mb-[100px] ${PAD}`} id="liste-unites">
      <div className={`${h2Cls} mb-[10px]`}>Notre offre de soin</div>
      <div>
        <TextLink href="/nos-specialites">Toutes nos spécialités</TextLink>
      </div>

      <div className="my-[30px] md:my-[60px]">
        <ul
          ref={ref}
          onScroll={update}
          className="m-0 flex list-none gap-[40px] overflow-x-auto scroll-smooth p-0 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {unites.map((u) => (
            <li key={u.titre} className="m-0 w-[332px] shrink-0 p-0">
              <a href={u.href} className="flex h-full flex-col">
                <img src={u.img} alt={u.titre} className="mb-[30px] w-full" />
                <div className="mb-[10px] mt-auto text-[20px] leading-[26px] font-normal text-navy">
                  {u.titre}
                </div>
                <p className="m-0 text-[16px] leading-[24px] font-light text-body">{u.desc}</p>
              </a>
            </li>
          ))}
        </ul>

        <div className="flex border-b border-line pb-[15px] md:pb-[30px]">
          <button
            type="button"
            onClick={() => go(-1)}
            disabled={atStart}
            aria-label="Précédent"
            className={`ml-auto bg-transparent ${atStart ? "text-line" : "text-brand hover:text-brand-dark"}`}
          >
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M15 5l-7 7 7 7" />
            </svg>
          </button>
          <button
            type="button"
            onClick={() => go(1)}
            disabled={atEnd}
            aria-label="Suivant"
            className={`bg-transparent ${atEnd ? "text-line" : "text-brand hover:text-brand-dark"}`}
          >
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
}

/* ---------- But non lucratif ---------- */
function NonProfit() {
  return (
    <section className={`mb-[60px] md:mb-[100px] ${PAD}`}>
      <div className="flex flex-col border-b border-line pb-[60px] md:flex-row md:pb-[100px]">
        <div className="md:mr-[40px] md:w-[48.276%]">
          <h2 className={`${h2Cls} mb-[30px]`}>Un organisme à but non-lucratif</h2>
        </div>
        <div className="md:w-[48.276%]">
          <p className="m-0 mb-[24px] text-[16px] leading-[24px] font-light text-body">
            L&apos;Hôpital Américain de Paris est <strong className="font-bold">une organisation à but non lucratif</strong>{" "}
            créée en 1906 par les membres de la communauté américaine de Paris.
          </p>
          <TextLink href="/page/notre-histoire">Découvrir notre histoire</TextLink>
        </div>
      </div>
    </section>
  );
}

/* ---------- Actualités ---------- */
function News() {
  return (
    <section className={`mb-[100px] ${PAD}`}>
      <div className={`${h2Cls} mb-[10px]`}>Nos actualités</div>
      <TextLink href="/actualites-et-evenements">Voir toute l&apos;actualité</TextLink>
      <ul className="m-0 mt-[60px] flex list-none flex-col p-0 md:flex-row">
        {actualites.map((a) => (
          <li
            key={a.href}
            className="m-0 mb-[15px] border-b border-line p-0 pb-[15px] last:mb-0 last:border-b-0 last:pb-0 md:mb-0 md:mr-[40px] md:w-[31.0345%] md:border-b-0 md:pb-0 md:last:mr-0"
          >
            <a href={a.href} className="flex flex-col">
              <img src={a.img} alt={a.titre} className="w-full" />
              <span className="mb-[20px] mt-[20px] text-[20px] leading-[26px] font-normal text-navy transition-all duration-200 hover:text-brand md:mt-[30px]">
                {a.titre}
              </span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}

/* ---------- Push éditorial ---------- */
function Push() {
  return (
    <section className={`flex flex-col bg-soft py-[60px] md:flex-row md:py-[100px] ${PAD}`}>
      <div className="mt-[30px] md:order-none md:mr-[40px] md:mt-0 md:w-[48.276%] max-md:order-2">
        <Image
          src=""
          alt="Une institution reconnue en France et aux Etats unis"
          className="block w-full"
        />
      </div>
      <div className="md:w-[48.276%]">
        <div className="mb-[30px] mt-[25px] text-[30px] leading-[36px] font-light uppercase text-navy md:text-[40px] md:leading-[44px]">
          Une institution publique de référence au cœur de la Nyanga
        </div>
        <div className="text-[16px] leading-[24px] font-light text-body">
          Le statut public et la modernisation récente de l&apos;hôpital sont à la fois un gage d&apos;accessibilité et un gage de sécurité
          pour les patients. Ils lui permettent d&apos;être non seulement le pôle sanitaire central de la province de la Nyanga sous la
          tutelle du Ministère de la Santé du Gabon, mais également d&apos;offrir un plateau technique de pointe aux standards modernes.
        </div>
      </div>
    </section>
  );
}

/* ---------- Page ---------- */
export default function Home() {
  return (
    <div className="font-styrene">
      <Header />
      <main className="relative mx-auto w-full max-w-[1366px] bg-white">
        <Hero />
        <LinksBlock />
        <QuiSommesNous />
        <About />
        <Units />
        <News />
        <Push />
      </main>
      <Footer />
      <StickyBar />
    </div>
  );
}