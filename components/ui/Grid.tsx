import type { HTMLAttributes, ReactNode } from "react";

type GridProps = HTMLAttributes<HTMLDivElement> & { children: ReactNode; columns?: 2 | 3 | 4 };

export function Grid({ children, columns = 3, className = "", ...props }: GridProps) {
  return <div className={`grid-layout grid-${columns} ${className}`.trim()} {...props}>{children}</div>;
}
