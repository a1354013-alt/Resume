import { Github, Linkedin, Mail, MapPin, ArrowUp } from "lucide-react";
import { profile } from "@/data/profile";

export default function ContactSection() {
  const { email, linkedin, github } = profile.contact;
  return (
    <section
      id="contact"
      className="portfolio-contact"
      aria-labelledby="contact-title"
    >
      <div className="container">
        <div className="grid items-center gap-6 py-10 sm:py-12 lg:grid-cols-[1fr_auto]">
          <div>
            <h2
              id="contact-title"
              className="flex items-center gap-2 text-sm font-medium tracking-wide text-sky-200"
            >
              <span className="size-2 rounded-full bg-teal-300 shadow-[0_0_9px_#5eead480]" />
              聯絡方式
            </h2>
            <p className="portfolio-heading mt-3 text-balance">
              尋找 ERP 全端開發機會
            </p>
            <p className="mt-3 leading-7 text-slate-300">
              期待參與企業系統現代化，若團隊正在重構 ERP 或將 Delphi 系統轉至
              Web，歡迎來信聊聊。
            </p>
            <p className="mt-3 flex items-center gap-2 text-sm text-sky-100">
              <MapPin size={16} aria-hidden />
              {profile.location}
            </p>
          </div>
          <div className="grid w-fit max-w-full grid-cols-2 gap-3">
            <a
              className="portfolio-action col-span-2 bg-sky-300 text-slate-950 hover:bg-sky-200"
              href={"mailto:" + email}
            >
              <Mail aria-hidden />
              {email}
            </a>
            <a
              className="portfolio-action border border-sky-200/25 bg-slate-900/35 hover:border-sky-300"
              href={github}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Github aria-hidden />
              GitHub
            </a>
            <a
              className="portfolio-action border border-sky-200/25 bg-slate-900/35 hover:border-sky-300"
              href={linkedin}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Linkedin aria-hidden />
              LinkedIn
            </a>
          </div>
        </div>
        <div className="flex justify-between border-t border-white/10 py-5 text-sm text-slate-400">
          <span>
            © {new Date().getFullYear()} {profile.name}
          </span>
          <a
            href="#hero"
            className="inline-flex items-center gap-1 hover:text-sky-300"
          >
            回到頂端
            <ArrowUp size={15} aria-hidden />
          </a>
        </div>
      </div>
    </section>
  );
}
