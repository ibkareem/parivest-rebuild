import Link from "next/link";
import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";

export type ButtonVariant = "primary" | "secondary" | "ghost";
export type ButtonSize = "sm" | "md" | "lg";

type CommonProps = {
  children: ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
};

type NativeButtonProps = CommonProps & ButtonHTMLAttributes<HTMLButtonElement> & { href?: never; loading?: boolean };
type LinkButtonProps = CommonProps & AnchorHTMLAttributes<HTMLAnchorElement> & { href: string; loading?: never };

export function Button(props: NativeButtonProps | LinkButtonProps) {
  const { children, variant = "primary", size = "md", className = "" } = props;
  const classes = `button button-${variant} button-${size} ${className}`.trim();

  if ("href" in props && typeof props.href === "string") {
    const { href, children: linkChildren, variant: _variant, size: _size, className: _className, ...anchorProps } = props;
    return <Link href={href} className={classes} {...(anchorProps as AnchorHTMLAttributes<HTMLAnchorElement>)}>{linkChildren}</Link>;
  }

  const { loading = false, disabled, children: buttonChildren, variant: _variant, size: _size, className: _className, ...buttonProps } = props as NativeButtonProps;
  return (
    <button className={classes} disabled={disabled || loading} aria-busy={loading || undefined} {...(buttonProps as ButtonHTMLAttributes<HTMLButtonElement>)}>
      {loading ? <span className="button-spinner" aria-hidden="true" /> : null}
      {buttonChildren}
    </button>
  );
}
