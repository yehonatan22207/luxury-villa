import { ButtonHTMLAttributes, AnchorHTMLAttributes } from "react";

type Variant = "primary" | "secondary";

interface BaseProps {
  variant?: Variant;
  className?: string;
}

type ButtonAsButton = BaseProps &
  ButtonHTMLAttributes<HTMLButtonElement> & { href?: undefined };

type ButtonAsAnchor = BaseProps &
  AnchorHTMLAttributes<HTMLAnchorElement> & { href: string };

type Props = ButtonAsButton | ButtonAsAnchor;

const baseClasses =
  "inline-flex items-center justify-center gap-2 rounded-lg px-7 py-3.5 text-sm md:text-base font-semibold tracking-wide transition-colors duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold whitespace-nowrap";

const variantClasses: Record<Variant, string> = {
  primary:
    "bg-gold text-background shadow-lg shadow-black/40 hover:bg-gold-deep",
  secondary:
    "border border-gold/70 bg-black/20 text-cream hover:bg-gold/10",
};

export default function Button({ variant = "primary", className = "", ...props }: Props) {
  const classes = `${baseClasses} ${variantClasses[variant]} ${className}`;

  if ("href" in props && props.href) {
    const { href, ...rest } = props as ButtonAsAnchor;
    return (
      <a href={href} className={classes} {...rest}>
        {props.children}
      </a>
    );
  }

  const { ...rest } = props as ButtonAsButton;
  return (
    <button className={classes} {...rest}>
      {props.children}
    </button>
  );
}
