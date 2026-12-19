import ParticleBackground from "./ParticleBackground";
import OrbitalLines from "./OrbitalLines";
import { Link } from "wouter";
import { ArrowDown, FileText, Github } from "lucide-react";
import { profile } from "@/data/profile";
const outcomes = [
  [profile.erpExperience, "ERP 系統開發經驗"],
  ["26 秒 → 1 秒內", "簽核關鍵頁面查詢時間"],
  ["4 大", "ERP 核心模組開發與 Web 化"],
];
export default function HeroSection() {
  return (
    <section
      id="hero"
      aria-labelledby="position"
      className="portfolio-hero relative isolate overflow-hidden border-b border-white/10"
    >
      <ParticleBackground />
      <div className="container">
        <div className="grid items-center gap-6 py-9 md:py-12 lg:grid-cols-[3fr_2fr]">
          <div>
            <p className="flex items-baseline gap-3 text-xl font-semibold tracking-wider sm:text-2xl">
              {profile.name}
              <span className="text-base font-medium tracking-normal text-sky-300">
                {profile.nameEn}
              </span>
            </p>
            <h1
              id="position"
              className="mt-4 text-[clamp(1.06rem,5.6vw,2.8rem)] leading-tight text-white lg:text-[3.35vw] xl:text-[2.75rem]"
            >
              {profile.title}
            </h1>
            <p
              lang="en"
              className="mt-2 text-balance text-sm text-slate-400 sm:text-lg"
            >
              {profile.titleEn}
            </p>
            <p className="mt-5 max-w-[38rem] text-pretty text-base leading-7 text-slate-300 sm:text-lg sm:leading-8">
              {profile.summary}
            </p>
            <div className="mt-7 flex flex-wrap gap-1 sm:gap-3">
              <Link
                href="/resume"
                className="portfolio-action bg-sky-300 text-slate-950 hover:bg-sky-200"
              >
                <FileText />
                查看履歷
              </Link>
              <a
                href="#structure"
                className="portfolio-action border border-slate-500 hover:border-sky-300"
              >
                代表案例
                <ArrowDown />
              </a>
              <a
                href={profile.contact.github}
                target="_blank"
                rel="noopener noreferrer"
                className="portfolio-action hover:text-sky-300"
              >
                <Github />
                GitHub
              </a>
            </div>
          </div>
          <div className="relative hidden lg:block">
            <OrbitalLines />
            <img
              src={import.meta.env.BASE_URL + "erp-stack.svg"}
              alt=""
              width="480"
              height="340"
              className="relative w-full"
            />
          </div>
        </div>
        <dl className="grid grid-cols-[1fr_1.55fr_1.15fr] divide-x divide-white/15 border-t border-white/15 py-6 text-center sm:grid-cols-3 sm:py-8">
          {outcomes.map(([value, label]) => (
            <div
              key={label}
              className="flex flex-col-reverse justify-end gap-2 px-1"
            >
              <dt className="text-balance text-xs leading-5 text-slate-300 sm:text-base">
                {label}
              </dt>
              <dd className="text-[clamp(1rem,4.65vw,2.25rem)] font-semibold leading-tight tracking-tight text-sky-300">
                {value}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
