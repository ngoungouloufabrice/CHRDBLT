import Arrow from "./Arrow";

export const PAD = "px-[15px] md:px-[103px]";

export const h2Cls =
  "m-0 text-[30px] leading-[36px] md:text-[40px] md:leading-[44px] font-light uppercase text-navy";

export function TextLink({ href, children, className = "" }) {
  return (
    <a
      href={href}
      className={`inline-flex items-center text-[16px] leading-[24px] font-normal text-brand transition-colors duration-200 hover:text-brand-dark ${className}`}
    >
      {children}
      <Arrow className="ml-[5px] mt-[3px]" />
    </a>
  );
}
