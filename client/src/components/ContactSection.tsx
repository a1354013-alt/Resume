import { Github, Linkedin, Mail } from "lucide-react";
import { profile } from "@/data/profile";
export default function ContactSection() {
  const { email, linkedin, github } = profile.contact;
  return (
    <section id="contact" className="portfolio-section bg-[#0e192a]">
      <div className="container">
        <div className="flex flex-wrap items-center justify-between gap-5">
          <h2 className="portfolio-heading">聯絡方式</h2>
          <div className="flex flex-wrap gap-2">
            <a
              href={"mailto:" + email}
              className="portfolio-action bg-sky-300 text-slate-950 hover:bg-sky-200"
            >
              <Mail />
              {email}
            </a>
            <a
              href={linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="portfolio-action hover:text-sky-300"
            >
              <Linkedin />
              LinkedIn
            </a>
            <a
              href={github}
              target="_blank"
              rel="noopener noreferrer"
              className="portfolio-action hover:text-sky-300"
            >
              <Github />
              GitHub
            </a>
          </div>
        </div>
        <div className="mt-7 flex justify-between text-sm text-slate-400">
          <span>
            © {new Date().getFullYear()} {profile.name}
          </span>
          <a href="#hero" className="hover:text-sky-300">
            回到頂端 ↑
          </a>
        </div>
      </div>
    </section>
  );
}
