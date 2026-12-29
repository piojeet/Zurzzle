/**
 * @typedef {Object} CtaButtonProps
 * @property {import("react").ReactNode} [children]
 * @property {string} [href]
 * @property {() => void} [onClick]
 * @property {"button" | "submit" | "reset"} [type]
 * @property {string} [className]
 * @property {"default" | "hero"} [variant]
 * @property {number} [iconSize]
 */

/** @param {CtaButtonProps} props */
export default function CtaButton({
  children = "Book a Call",
  href = undefined,
  onClick = undefined,
  type = "button",
  className = "",
  variant = "default",
  iconSize = 11,
  ...props
}) {
  const variantClasses = variant === "hero"
    ? "w-fit gap-4 rounded-full py-2 pl-3.5 pr-3.5 text-[clamp(14px,2vw,20px)] md:gap-6 md:py-3 md:pl-5 md:pr-5"
    : "h-14 w-[180px] shrink-0 rounded-full pl-[22px] pr-[22px]";
  const classes = `group! flex cursor-pointer items-center justify-between bg-lime font-semibold text-black transition-transform hover:-translate-y-0.5 ${variantClasses} ${className}`;

  const content = (
    <>
      {children}
      <span className={variant === "hero"
        ? "grid h-9 w-9 shrink-0 place-items-center rounded-full bg-white md:h-11 md:w-11"
        : "grid size-8 shrink-0 place-items-center rounded-full bg-white"}>
        <svg
          width={iconSize}
          height={iconSize}
          viewBox="0 0 11 11"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
        >
          <g fill="currentColor">
            <path d="M6.39994 0H4.2666V2.13333H6.39994V0Z" />
            <path d="M8.53324 0H6.3999V2.13333H8.53324V0Z" />
            <path d="M10.6668 0H8.53345V2.13333H10.6668V0Z" />
            <path d="M10.6668 2.1333H8.53345V4.26663H10.6668V2.1333Z" />
            <path d="M10.6668 4.26672H8.53345V6.40006H10.6668V4.26672Z" />
            <path d="M8.53324 2.1333H6.3999V4.26663H8.53324V2.1333Z" />
            <path d="M6.39994 4.26672H4.2666V6.40006H6.39994V4.26672Z" />
            <path d="M4.26639 6.40002H2.13306V8.53336H4.26639V6.40002Z" />
            <path d="M2.13333 8.53333H0V10.6667H2.13333V8.53333Z" />
          </g>
        </svg>
      </span>
    </>
  );

  if (href) {
    return (
      <a href={href} className={classes} {...props}>
        {content}
      </a>
    );
  }

  return (
    <button type={type} onClick={onClick} className={classes} {...props}>
      {content}
    </button>
  );
}
