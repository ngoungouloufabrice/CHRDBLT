"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import Arrow from "./Arrow";
import { PAD } from "./shared";

const secondaryNav = [
  { label: "Qui sommes nous?", href: "/QuiSommesNous" },
  { label: "Nos services", href: "/NosServices" },
  { label: "Notre direction", href: "/notre-direction" },
  { label: "Actualités", href: "/actualites" },
  { label: "Contactez-nous", href: "/contactez-nous" },
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <div className="sticky top-0 z-40 w-full bg-white">
        <div className="mx-auto w-full max-w-[1366px]">
          <header
            className={`relative border-b border-black/[.06] py-[20px] ${PAD} flex min-[920px]:grid min-[920px]:grid-cols-[1fr_auto_auto] min-[920px]:grid-rows-[63px_auto] min-[920px]:gap-x-[20px]`}
          >
            {/* logo */}
            <Link
              href="/"
              className="flex w-full min-w-[100px] max-w-[100px] items-center self-end md:self-center min-[920px]:col-start-1 min-[920px]:row-start-1"
            >
              <Image src="/logo.png" alt="logo" width={200} height={200} />
            </Link>

            {/* nav liens principaux */}
            <ul className="m-0 hidden list-none items-center justify-end p-0 min-[920px]:col-start-2 min-[920px]:row-start-1 min-[920px]:flex">
              <li className="relative m-0 flex p-0">
                {/* <a
                href="/trouver-un-medecin"
                className="whitespace-nowrap rounded-l-[4px] border border-brand-fill bg-brand-fill px-[20px] pt-[14px] pb-[15px] text-[14px] leading-[14px] font-semibold text-white"
              >
                Trouver un médecin
              </a> */}

                <nav className="hidden min-[920px]:col-start-2 min-[920px]:row-start-2 min-[920px]:flex">
                  <ul className="m-0 flex list-none gap-[20px] p-0 font-normal">
                    {secondaryNav.map((l) => (
                      <li key={l.label} className="m-0 p-0">
                        <a href={l.href} className="text-[16px] leading-[24px] text-navy">
                          {l.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </nav>
              </li>
            </ul>

            {/* hamburger mobile */}
            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              className="ml-auto flex items-center border-0 bg-transparent text-[12px] leading-[14px] font-medium uppercase tracking-[-0.5px] text-navy hover:text-brand min-[920px]:hidden"
            >
              Menu
              <span className="ml-[11px] mt-[1px] flex flex-col gap-[4px]">
                <i className="block h-[2px] w-[20px] bg-current" />
                <i className="block h-[2px] w-[20px] bg-current" />
                <i className="block h-[2px] w-[20px] bg-current" />
              </span>
            </button>
          </header>
        </div>
      </div>

      {/* menu mobile plein écran */}
      {menuOpen && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-white">
          <button
            type="button"
            onClick={() => setMenuOpen(false)}
            className="absolute right-[20px] top-[20px] text-[24px] leading-none text-navy"
            aria-label="Fermer"
          >
            ✕
          </button>
          <ul className="m-0 list-none p-0 pt-[60px]">
            {secondaryNav.map((l) => (
              <li key={l.label} className="relative m-0 border-b border-line p-0 first:border-t">
                <a href={l.href} className="flex px-[20px] py-[15px] text-[16px] font-normal text-navy">
                  {l.label}
                </a>
                <Arrow size={24} className="absolute right-[15px] top-1/2 -translate-y-1/2 text-brand" />
              </li>
            ))}
          </ul>
        </div>
      )}
    </>
  );
}
