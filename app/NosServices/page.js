"use client";

import { useMemo, useState } from "react";
import { FiSearch, FiArrowLeft, FiPhone, FiMail } from "react-icons/fi";
import {
  Arrow,
  Header,
  Footer,
  StickyBar,
  CookieBanner,
} from "../components";

/* ---------- données ---------- */
const services = [
  ["Médecine générale", "/"],
  ["Pédiatrie", "/"],
  ["Maternité", "/"],
  ["Gynécologie", "/"],
  ["Chirurgie", "/"],
  ["Urgences", "/"],
  ["Laboratoire", "/"],
  ["Imagerie médicale", "/"],
];

const norm = (s) =>
  s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();

/* ---------- bloc contact (bas de page) ---------- */
function ContactBlock() {
  return (
    <section className="mb-[30px] md:mb-[60px] md:bg-soft">
      <div className="mx-auto w-full max-w-[1366px] px-[15px] md:px-0">
        <div className="flex flex-col bg-soft p-[30px] md:grid md:grid-cols-2 md:gap-x-[3.4482758621%] md:px-[203px] md:py-[60px]">
          <h3 className="m-0 mb-[10px] text-[20px] leading-[26px] font-normal uppercase text-navy md:col-start-1 md:row-start-1">
            Vous ne savez dans quelle service vous devez consulter ?
          </h3>
          <div className="text-[16px] leading-[24px] font-light text-body max-md:mb-[30px] md:col-start-1 md:row-start-2">
            La liste ci-dessus n&apos;est pas exhaustive, n&apos;hésitez pas à nous contacter en cas de besoin
          </div>

          <div className="flex items-center md:col-start-2 md:row-start-1">
            <FiPhone size={32} className="mr-[20px] shrink-0 text-brand" />
            <a href="tel:+33146412525" className="text-[16px] leading-[24px] font-normal text-navy">
              Appelez-nous
              <span className="block font-light text-muted">+241 11 82 03 77</span>
            </a>
          </div>

          {/* <div className="flex items-center max-md:mt-[20px] md:col-start-2 md:row-start-2">
            <FiMail size={32} className="mr-[20px] shrink-0 text-brand" />
            <a
              href="mailto:INFORMATION@ahparis.org"
              className="text-[16px] leading-[24px] font-normal text-navy"
            >
              Envoyez nous un message
            </a>
          </div> */}
        </div>
      </div>
    </section>
  );
}

/* ---------- Page ---------- */
export default function NosServices() {
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);

  const results = useMemo(() => {
    const q = norm(query.trim());
    return q ? services.filter(([t]) => norm(t).includes(q)) : services;
  }, [query]);

  return (
    <div className="overflow-x-hidden font-styrene">
      <Header />

      <main>
        {/* bandeau gris : titre + description */}
        <div className="bg-soft">
          <div className="mx-auto w-full max-w-[1366px] px-[15px] py-[30px] md:min-h-[29px] md:px-[103px] md:py-[60px]">
            <h1 className="m-0 text-center text-[40px] leading-[44px] font-light uppercase text-navy md:text-[46px] md:leading-[50px]">
              Nos services
            </h1>
          </div>
        </div>

        {/* recherche + liste */}
        <div className="mx-auto w-full max-w-[1366px] px-[15px] pt-[30px] md:-mt-[45px] md:px-[103px] md:pt-0">
          <div className="mt-[60px] md:mb-[60px]">
            {results.length === 0 ? (
              <p className="m-0 text-[16px] font-light text-muted">Aucun résultat.</p>
            ) : (
              <ul className="m-0 flex list-none flex-wrap p-0">
                {results.map(([titre, href]) => (
                  <li
                    key={href}
                    className="m-0 mb-[10px] w-full p-0 md:max-w-[calc(50%-20px)] md:odd:mr-[20px]"
                  >
                    <a
                      href={href}
                      title={titre}
                      className="relative block rounded-[4px] border border-line p-[30px]"
                    >
                      <span className="block max-w-[446px] text-[20px] leading-[26px] font-normal normal-case text-navy max-md:pr-[40px]">
                        {titre}
                      </span>
                      <Arrow
                        size={24}
                        className="absolute right-[30px] top-1/2 -translate-y-1/2 text-brand"
                      />
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>

        <ContactBlock />
      </main>

      <Footer />
      <StickyBar />
      <CookieBanner />
    </div>
  );
}