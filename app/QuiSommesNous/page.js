"use client";

import { FiChevronLeft } from "react-icons/fi";
import {
  PAD,
  h2Cls,
  Arrow,
  TextLink,
  Header,
  Footer,
  StickyBar,
  CookieBanner,
} from "../components";
import Link from "next/link";

/* ---------- données ---------- */
const hubLinks = [
  { label: "Identité & vocation", href: "#identite-vocation" },
  { label: "Rôle & service public", href: "#role-service-public" },
  { label: "Historique & repères", href: "#historique" },
  { label: "Missions & vision", href: "#missions-vision" },
];

const missionsList = [
  {
    titre: "Accès aux soins",
    desc: "Faciliter l'orientation et l'accueil des populations de Tchibanga et de l'ensemble de la province de la Nyanga au sein d'un établissement public de référence.",
  },
  {
    titre: "Qualité de prise en charge",
    desc: "Veiller à la rigueur des protocoles de soins, à la sécurité des patients et au professionnalisme des équipes médicales et paramédicales.",
  },
  {
    titre: "Prévention et sensibilisation",
    desc: "Accompagner les actions de santé publique, d'information préventive et de sensibilisation adaptées aux réalités sanitaires locales.",
  },
  {
    titre: "Accompagnement des populations",
    desc: "Placer l'écoute, le respect de la dignité humaine et la proximité avec les familles au cœur de la mission hospitalière.",
  },
];

/* ---------- bloc texte (titre à gauche, texte + liens à droite) ---------- */
function TextSection({ id, title, links = [], separator = false, children }) {
  return (
    <section
      id={id}
      className={`mx-auto my-[60px] flex w-full flex-wrap md:my-[100px] ${PAD}`}
    >
      {separator && (
        <div className="mx-auto w-full max-w-[1160px] border-t border-line pb-[80px] md:pb-[100px]" />
      )}
      <div className="flex w-full flex-col md:flex-row">
        <div className="md:mr-[40px] md:w-[40%]">
          <h2 className={`${h2Cls} mb-[20px] md:mb-[30px]`}>{title}</h2>
        </div>
        <div className="w-full md:ml-auto md:max-w-[52%]">
          <div className="text-[16px] leading-[26px] font-light text-body [&_p]:mb-[20px] [&_p]:mt-0 [&_p:last-of-type]:mb-[24px] [&_strong]:font-bold [&_strong]:text-navy">
            {children}
          </div>
          {links.length > 0 && (
            <ul className="m-0 list-none p-0">
              {links.map((l) => (
                <li key={l.label} className="m-0 mb-[10px] p-0 last:mb-0">
                  <TextLink href={l.href}>{l.label}</TextLink>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </section>
  );
}

/* ---------- Page ---------- */
export default function QuiSommesNous() {
  return (
    <div className="overflow-x-clip font-styrene">
      <Header />

      {/* fil d'Ariane + bandeau bleu */}
      <div className="bg-navy md:mb-[100px]">
        <div className="mx-auto w-full max-w-[1366px]">
          <nav className={`pb-[10px] pt-[60px] ${PAD}`} aria-label="Fil d'Ariane">
            <Link
              href="/"
              className="inline-flex items-center text-[16px] leading-[24px] font-normal text-white transition-colors duration-200 hover:text-brand"
            >
              <FiChevronLeft size={24} className="mr-[5px] mt-[1px]" />
              Accueil
            </Link>
          </nav>

          <header className="flex flex-col md:flex-row md:flex-wrap md:justify-between md:px-[103px] md:pb-[120px] max-md:pb-0">
            <h1 className="m-0 block w-full text-[36px] leading-[42px] font-light uppercase text-white max-md:mb-[30px] max-md:px-[15px] md:flex md:w-[42%] md:items-center md:justify-center md:border md:border-white md:p-[24px] md:text-[28px] md:leading-[38px] min-[1280px]:text-[42px] min-[1280px]:leading-[48px]">
              Qui sommes-nous ?
            </h1>
            <div className="w-full max-md:mb-[50px] max-md:px-[15px] md:ml-auto md:w-[52%]">
              <ul className="m-0 flex list-none flex-col flex-wrap items-start p-0 md:flex-row md:items-stretch">
                {hubLinks.map((l) => (
                  <li key={l.label} className="m-0 mb-[20px] p-0 md:w-1/2">
                    <a
                      href={l.href}
                      className="flex items-center pr-[30px] text-[16px] leading-[24px] font-normal text-white transition-colors hover:text-brand"
                    >
                      {l.label}
                      <Arrow className="ml-[5px] mt-[1px]" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </header>
        </div>
      </div>

      <main className="mx-auto w-full max-w-[1366px] bg-white">
        <TextSection
          id="identite-vocation"
          title="Identité & vocation"
          links={[
            { label: "Découvrir nos spécialités", href: "/nos-specialites" },
            { label: "Contacter l'établissement", href: "/contact" },
          ]}
        >
          <p>
            Le <strong>Centre Hospitalier Régional de Tchibanga (CHRT)</strong>, également connu
            sous le nom de <strong>Centre hospitalier régional Dr Benjamin-Ngoubou</strong>, est un
            établissement hospitalier public situé à Tchibanga, chef-lieu de la province de la
            Nyanga, au Gabon.
          </p>
          <p>
            Ancré dans le territoire et tourné vers la qualité du service rendu aux populations, il
            occupe une place structurante dans l&apos;offre de soins régionale au bénéfice des
            habitants de la commune et des localités environnantes.
          </p>
        </TextSection>

        <TextSection
          id="role-service-public"
          separator
          title="Service public & portail institutionnel"
          links={[
            { label: "Informations patients & visiteurs", href: "/informations-patients-visiteurs" },
          ]}
        >
          <p>
            En tant que structure de référence provinciale, le CHRT contribue à la continuité et à
            l&apos;orientation des parcours de soins, tout en assurant l&apos;accueil des usagers
            avec écoute, dignité et sens du service public hospitalier, ainsi que l&apos;amélioration
            constante des conditions d&apos;accueil, de sécurité et d&apos;information des
            patients.
          </p>
          <p>
            À travers ce projet de portail institutionnel, l&apos;établissement vise à offrir aux
            citoyens, aux patients, aux familles et aux partenaires un point d&apos;information clair,
            fiable et rassurant sur son organisation, ses missions de santé publique et son offre de
            soins validée.
          </p>
        </TextSection>

        <TextSection id="historique" separator title="Historique de l'établissement">
          <p>
            Installé dans le quartier de Mavoundi à Tchibanga, l&apos;établissement a été inauguré
            le 17 août 2008 par le président Omar Bongo Ondimba afin de remplacer l&apos;ancien
            hôpital régional et de renforcer l&apos;offre de soins dans le sud du Gabon.
          </p>
          <p>
            Il rend hommage au Dr Benjamin Ngoubou (1925–2008), médecin gabonais formé à Lyon, chef
            de service de maternité/gynécologie à Libreville et ancien ministre (notamment des
            Affaires étrangères et du Travail et des Affaires sociales).
          </p>
          <p>
            Malgré de fortes attentes locales à son inauguration en août 2008, le nouvel hôpital a
            dû faire face dès ses débuts à des ajustements techniques, comme le raccordement
            progressif en eau et en électricité signalé en mai 2009, tandis que l&apos;ancien
            hôpital régional connaissait des pillages et une reconversion de ses locaux.
          </p>
          <p className="rounded-[4px] bg-soft p-[16px] text-[14px] leading-[22px] italic text-muted">
            Note provisoire : les repères historiques et dates officielles restent susceptibles
            d&apos;être précisés et validés à partir des archives et confirmations de la Direction
            Générale du CHRT.
          </p>
        </TextSection>

        <TextSection id="missions-vision" separator title="Missions & vision">
          <p>
            Porté par des orientations fondamentales au service de la santé collective, le CHRT place
            l&apos;accès aux soins, la qualité de prise en charge, la prévention et la
            sensibilisation ainsi que l&apos;accompagnement des populations au cœur de son action :
          </p>
          <div className="mt-[24px] grid gap-[20px] sm:grid-cols-2">
            {missionsList.map((m) => (
              <div key={m.titre} className="rounded-[4px] border border-line bg-soft p-[20px]">
                <h3 className="m-0 mb-[8px] text-[18px] leading-[24px] font-normal text-navy">
                  {m.titre}
                </h3>
                <p className="m-0 text-[15px] leading-[22px] font-light text-body">{m.desc}</p>
              </div>
            ))}
          </div>
        </TextSection>
      </main>

      <Footer />
      <StickyBar />
      <CookieBanner />
    </div>
  );
}