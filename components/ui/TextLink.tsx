import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export function TextLink({
  href,
  children,
  newTab = false,
}: {
  href: string;
  children: React.ReactNode;
  newTab?: boolean;
}) {
  const isExternal = /^(mailto:|tel:|https?:\/\/)/.test(href);
  if (isExternal) {
    return (
      <a
        className="text-link mono-meta"
        href={href}
        {...(newTab ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      >
        {children}
        <ArrowUpRight size={15} aria-hidden />
      </a>
    );
  }
  return (
    <Link className="text-link mono-meta" href={href}>
      {children}
      <ArrowUpRight size={15} aria-hidden />
    </Link>
  );
}
