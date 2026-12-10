import Arrow from "./Arrow";
import { PAD } from "./shared";

export default function Footer() {
  return (
    <footer className="mb-[82px] bg-navy text-white">
        <div className="mx-auto w-full max-w-[1366px]">
          <div className={PAD}>
            {/* haut */}
            <div className="flex flex-col items-start border-b border-white/20 py-[30px] md:flex-row md:flex-wrap md:items-center md:py-[40px]">
              <h3 className="m-0 mb-[26px] text-[18px] leading-[22px] font-light uppercase text-white md:mb-0">
                Une question ? Une demande ?
              </h3>
              <a
                href="/contact"
                className="flex w-full items-center justify-center rounded-[4px] bg-white px-[27px] pb-[16px] pt-[15px] text-[16px] leading-[24px] font-normal text-brand transition-all duration-200 hover:bg-brand hover:text-white md:ml-auto md:w-auto md:justify-start"
              >
                Contacter le Centre Hospitalier Régional de Tchibanga
                <Arrow size={24} className="ml-[5px]" />
              </a>
            </div>

            {/* bas */}
            <div className="flex flex-wrap items-start py-[30px] md:py-[40px]">
              {/* col 1 */}
              <div className="mr-[40px] w-full max-md:mb-[60px] max-md:mr-0 md:max-w-[calc(33.3333%-26.6667px)]">
                <h3 className="m-0 mb-[10px] text-[18px] leading-[22px] font-light uppercase text-white">
                  L&apos;hôpital vous accueille 24H/24 7J/7
                </h3>
                <div className="mb-[10px] text-[14px] leading-[20px] font-light text-muted">
                  Les visites aux patients hospitalisés <br /> sont autorisées sous conditions
                </div>
              </div>

              {/* col 2 */}
              <div className="mr-[40px] w-full max-md:mb-[30px] max-md:mr-[10px] max-md:max-w-[calc(50%-5px)] md:max-w-[calc(16.6667%-33.3333px)]">
                <h3 className="m-0 mb-[10px] text-[16px] leading-[24px] font-normal uppercase text-white">
                  Localisation
                </h3>
                <ul className="m-0 list-none space-y-[6px] p-0 text-[14px] leading-[22px] font-light text-muted">
                  <li>Mavoundi, Tchibanga, Gabon</li>
                  <li>
                    Quartier Mavoundi, route de Mayumba, Tchibanga, province de la Nyanga, Gabon - BP 04
                  </li>
                </ul>
              </div>

              {/* col 3
              <div className="mr-[40px] w-full max-md:mb-[30px] max-md:mr-0 max-md:max-w-[calc(50%-5px)] md:max-w-[calc(16.6667%-33.3333px)]">
                <h3 className="m-0 mb-[10px] text-[16px] leading-[24px] font-normal uppercase text-white">
                  Examens
                </h3>
                <ul className="m-0 list-none p-0">
                  {examens.map(([l, h]) => (
                    <li key={l} className="m-0 p-0">
                      <a href={h} className="text-[14px] leading-[24px] font-light text-muted hover:text-white">
                        {l}
                      </a>
                    </li>
                  ))}
                </ul>
                <a href="/examens" className="mt-[10px] block text-[14px] leading-[18px] font-normal md:mt-[20px]">
                  Voir tout
                </a>
              </div>

              {/* col 4 
              <div className="w-full max-md:max-w-[calc(50%-5px)] md:max-w-[calc(33.3333%-26.6667px)]">
                <h3 className="m-0 mb-[20px] text-[16px] leading-[24px] font-normal uppercase text-white">
                  Nos réseaux sociaux
                </h3>
                <ul className="m-0 flex list-none items-start p-0">
                  {socials.map(({ Icon, href, label }) => (
                    <li key={label} className="m-0 mr-[20px] max-w-[24px] p-0 last:mr-0">
                      <a href={href} target="_blank" rel="noopener noreferrer" aria-label={label}>
                        <Icon size={22} className="text-white" />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>*/}
            </div>
          </div>
        </div>
    </footer>
  );
}
