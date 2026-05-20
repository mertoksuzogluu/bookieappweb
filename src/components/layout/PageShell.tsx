import { type ReactNode } from "react";

interface PageShellProps {
  children: ReactNode;
  className?: string;
  dark?: boolean;
}

export function PageShell({ children, className = "", dark = false }: PageShellProps) {
  return (
    <div className={dark ? "bg-evergreen text-ivory" : "bg-ivory"}>
      <div className={`mx-auto max-w-7xl ${className}`}>{children}</div>
    </div>
  );
}
