"use client";

import { useEffect, useState } from "react";
import { FiPhone, FiChevronUp } from "react-icons/fi";

export default function StickyBar() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 400);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      className={`fixed left-0 z-30 flex w-full items-center bg-white py-[16px] pl-[30px] shadow-[0_0_15px_rgba(0,0,0,.1)] transition-all duration-500 ease-out ${
        show ? "bottom-0" : "-bottom-[85px]"
      }`}
    >
      <div className="flex items-center max-md:hidden">
        <FiPhone size={32} className="mr-[20px] text-navy" />
        <div>
          <a href="tel:+24111820377" className="text-[16px] leading-[24px] font-normal text-navy">
            Contactez-nous
          </a>
          <span className="block text-[16px] leading-[24px] font-light text-muted">+241 11 82 03 77</span>
        </div>
      </div>
      <a
        href=""
        target="_blank"
        rel="noopener noreferrer"
        className="relative ml-auto mr-[30px] flex cursor-pointer items-center rounded-[4px] border border-brand bg-brand px-[30px] py-[12px] text-[16px] leading-[24px] font-normal text-white transition-all duration-200 hover:border-brand-dark hover:bg-brand-dark max-md:w-full max-md:justify-center"
      >
        Prendre rendez-vous
        <FiChevronUp size={16} className="ml-[30px] mt-[5px] max-md:hidden" />
      </a>
      <button
        type="button"
        aria-label="Haut de page"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        className="relative mr-[15px] flex w-[80px] items-center justify-center self-stretch text-navy hover:text-brand max-md:hidden"
      >
        <span className="absolute -top-[16px] bottom-0 left-0 h-[83px] border-l border-line" />
        <FiChevronUp size={24} />
      </button>
    </div>
  );
}
