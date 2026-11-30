import type { HTMLAttributes, ReactNode } from "react";

export function Stack({ children, className = "", ...props }: HTMLAttributes<HTMLDivElement> & { children: ReactNode }) {
  return <div className={`stack ${className}`.trim()} {...props}>{children}</div>;
}
