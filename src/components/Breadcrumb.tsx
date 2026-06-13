"use client";

import Link from "next/link";

interface BreadcrumbItem {
  label: string;
  href?: string;
}

export default function Breadcrumb({ items }: { items: BreadcrumbItem[] }) {
  return (
    <nav className="text-sm text-stone-400 dark:text-stone-500 mb-8 flex items-center flex-wrap gap-1">
      <Link href="/" className="hover:text-amber-600 transition-colors">Inicio</Link>
      {items.map((item, i) => (
        <span key={i} className="flex items-center gap-1">
          <span className="mx-1">/</span>
          {item.href ? (
            <Link href={item.href} className="hover:text-amber-600 transition-colors">
              {item.label}
            </Link>
          ) : (
            <span className="text-stone-600 dark:text-stone-300">{item.label}</span>
          )}
        </span>
      ))}
    </nav>
  );
}
