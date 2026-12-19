import { Link } from "wouter";
import { Layers3, Mail } from "lucide-react";
import { pageLinks } from "@/data/navigation";
export default function FloatingNavbar() {
  return (
    <nav
      aria-label="主要導覽"
      className="border-b border-white/10 bg-[#0a111d]"
    >
      <div className="container flex h-16 items-center justify-between gap-2 text-sm text-slate-300 md:text-base">
        {pageLinks.map(({ key, href, label }) => (
          <Link
            key={key}
            href={href}
            aria-current={key === "home" ? "page" : undefined}
            className={
              key === "home"
                ? "flex items-center gap-2 font-semibold text-sky-300 sm:mr-auto"
                : "sm:ml-8 hover:text-sky-300"
            }
          >
            {key === "home" && (
              <Layers3 aria-hidden className="hidden sm:block" />
            )}
            {label}
          </Link>
        ))}
        <a
          href="#contact"
          aria-label="聯絡方式"
          className="inline-flex items-center gap-2 text-sky-300 sm:ml-8"
        >
          <Mail size={18} />
          <span className="hidden sm:inline">聯絡方式</span>
        </a>
      </div>
    </nav>
  );
}
