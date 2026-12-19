import { type ReactNode, useId, useState } from "react";
import { Link } from "wouter";
import { ExternalLink, Github, Linkedin, Mail } from "lucide-react";
import SEOHead from "@/components/SEOHead";
import ScrollToTopButton from "@/components/ScrollToTopButton";
import PageAnchorNav, { type PageAnchor } from "@/components/PageAnchorNav";
import { profile } from "@/data/profile";
import {
  certificationGroups,
  type CertificationItem,
} from "@/data/certifications";
import { earlierExperienceSummary, currentJob } from "@/data/experience";

function ResumeLink({
  href,
  label,
  icon,
}: {
  href: string;
  label: string;
  icon: ReactNode;
}) {
  return (
    <a
      href={href}
      target={href.startsWith("mailto:") ? undefined : "_blank"}
      rel={href.startsWith("mailto:") ? undefined : "noopener noreferrer"}
      className="inline-flex items-center gap-2 rounded-lg border border-slate-700/40 bg-slate-900/40 px-4 py-2 text-slate-200 transition-colors hover:border-slate-600/50 hover:bg-slate-900/60"
    >
      {icon}
      <span className="text-sm font-medium">{label}</span>
      {!href.startsWith("mailto:") && (
        <ExternalLink className="h-4 w-4 text-slate-400" />
      )}
    </a>
  );
}

function Section({
  id,
  title,
  children,
}: {
  id: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <section
      id={id}
      className="scroll-mt-24 space-y-5 rounded-2xl border border-cyan-500/10 bg-slate-950/45 p-6 shadow-lg shadow-cyan-950/10"
    >
      <h2 className="text-2xl font-bold text-cyan-300">{title}</h2>
      {children}
    </section>
  );
}

function CertificationItemView({ item }: { item: CertificationItem }) {
  return (
    <li>
      {item.nameEn && item.nameZh ? (
        <div className="space-y-0.5">
          <p>{item.nameEn}</p>
          <p className="text-xs leading-relaxed text-slate-400">
            {item.nameZh}
          </p>
        </div>
      ) : (
        item.name
      )}
    </li>
  );
}

const googleCoreCompactNames: Record<string, string> = {
  "google-analytics-certification": "分析認證",
  "google-ads-measurement-certification": "評估認證",
  "google-ads-search-certification": "搜尋廣告認證",
  "google-ads-display-certification": "多媒體廣告認證",
};

function CompactGoogleCertificationItem({ item }: { item: CertificationItem }) {
  return (
    <li>
      {item.nameEn && item.nameZh ? (
        <div className="space-y-0.5">
          <p>{item.nameEn}</p>
          <p className="text-xs leading-relaxed text-slate-400">
            {googleCoreCompactNames[item.id] ?? item.nameZh}
          </p>
        </div>
      ) : (
        item.name
      )}
    </li>
  );
}

function GoogleCertificationCard({
  group,
}: {
  group: (typeof certificationGroups)[number];
}) {
  const [isExpanded, setIsExpanded] = useState(false);
  const disclosureId = useId();
  const coreGroup = group.subgroups?.find(
    subgroup => subgroup.id === "google-core-certifications"
  );
  const badgeGroup = group.subgroups?.find(
    subgroup => subgroup.id === "google-professional-digital-badges"
  );
  const otherGroup = group.subgroups?.find(
    subgroup => subgroup.id === "other-google-certifications"
  );
  const additionalCount =
    (badgeGroup?.items.length ?? 0) + (otherGroup?.items.length ?? 0);

  return (
    <article
      data-testid="certification-group"
      className="rounded-xl border border-slate-700/35 bg-slate-900/35 p-5"
    >
      <h3 className="mb-4 text-lg font-semibold text-slate-100">
        {group.title}
      </h3>
      <div className="space-y-4">
        {coreGroup && (
          <section className="space-y-2">
            <h4 className="text-sm font-semibold text-cyan-200">
              {coreGroup.title}
            </h4>
            <ul className="space-y-2 text-sm leading-relaxed text-slate-300">
              {coreGroup.items.map(item => (
                <CompactGoogleCertificationItem key={item.id} item={item} />
              ))}
            </ul>
          </section>
        )}

        <p className="text-sm leading-relaxed text-slate-400">
          另持有 4 項專業數位徽章與 1 項其他 Google 認證
        </p>

        <button
          type="button"
          aria-expanded={isExpanded}
          aria-controls={disclosureId}
          onClick={() => setIsExpanded(current => !current)}
          className="inline-flex rounded-lg border border-cyan-500/40 bg-cyan-500/15 px-3 py-2 text-sm font-medium text-cyan-100 transition-colors motion-reduce:transition-none hover:bg-cyan-500/25 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-300"
        >
          {isExpanded
            ? "收合認證與徽章"
            : `展開查看 ${additionalCount} 項認證與徽章`}
        </button>

        {isExpanded && (
          <div id={disclosureId} className="space-y-4">
            {badgeGroup && (
              <section className="space-y-2 border-t border-slate-700/30 pt-3">
                <h4 className="text-sm font-semibold text-cyan-200">
                  專業數位徽章
                </h4>
                <ul className="space-y-2 text-sm leading-relaxed text-slate-300">
                  {badgeGroup.items.map(item => (
                    <CertificationItemView key={item.id} item={item} />
                  ))}
                </ul>
              </section>
            )}

            {otherGroup && (
              <section className="space-y-2 border-t border-slate-700/30 pt-3">
                <h4 className="text-sm font-semibold text-cyan-200">
                  其他 Google 認證
                </h4>
                <ul className="space-y-2 text-sm leading-relaxed text-slate-300">
                  {otherGroup.items.map(item => (
                    <CertificationItemView key={item.id} item={item} />
                  ))}
                </ul>
              </section>
            )}
          </div>
        )}
      </div>
    </article>
  );
}

const resumeAnchors: PageAnchor[] = [
  { id: "summary", label: "個人摘要" },
  { id: "skills", label: "核心能力" },
  { id: "experience", label: "工作經驗" },
  { id: "achievements", label: "技術成果" },
  { id: "education", label: "教育背景" },
  { id: "certifications", label: "專業證照" },
];

const skills = [
  "Delphi",
  "Legacy System Refactor",
  "Vue 3",
  "React",
  "TypeScript",
  "Go",
  "Node.js",
  "RESTful API",
  "SQL Server",
  "ERP 系統導入",
  "效能優化",
  "Root Cause Analysis",
];

export default function Resume() {
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <>
      <SEOHead
        title={`履歷｜${profile.name}`}
        description="精簡版履歷，聚焦 ERP 系統開發、Legacy 重構、Web 化與核心工程成果。"
        canonicalPath="/resume"
      />

      <div className="min-h-screen bg-[#0a111d]">
        <div className="relative z-10">
          <nav className="sticky top-0 z-50 border-b border-cyan-500/10 bg-slate-950/60 backdrop-blur-md">
            <div className="mx-auto flex max-w-4xl items-center justify-between px-6 py-4">
              <Link
                href="/"
                className="font-mono text-cyan-400 transition-colors hover:text-cyan-300"
              >
                首頁
              </Link>

              <p className="font-mono text-sm text-slate-400">履歷</p>

              <div className="flex items-center gap-4">
                <Link
                  href="/experience"
                  className="font-mono text-xs text-slate-400 transition-colors hover:text-cyan-400"
                >
                  工作經驗
                </Link>
                <span className="text-slate-600">|</span>
                <Link
                  href="/projects"
                  className="font-mono text-xs text-slate-400 transition-colors hover:text-cyan-400"
                >
                  專案
                </Link>
                <span className="text-slate-600">|</span>
                <Link
                  href="/biography"
                  className="font-mono text-xs text-slate-400 transition-colors hover:text-cyan-400"
                >
                  自傳
                </Link>
              </div>
            </div>
          </nav>

          <div className="mx-auto grid max-w-7xl grid-cols-1 items-start gap-8 px-6 pb-16 pt-8 xl:grid-cols-[180px_minmax(0,1fr)]">
            <PageAnchorNav anchors={resumeAnchors} />

            <div className="min-w-0 space-y-10 xl:max-w-4xl">
              <header className="space-y-5">
                <div className="space-y-3">
                  <p className="font-mono text-sm text-cyan-300">
                    {profile.titleEn}
                  </p>
                  <h1 className="text-3xl font-bold text-white sm:text-4xl md:text-5xl">
                    {profile.name} {profile.nameEn}
                  </h1>
                  <p className="text-xl text-slate-200">{profile.title}</p>
                </div>

                <div className="flex flex-wrap gap-3 pt-2">
                  <ResumeLink
                    href={`mailto:${profile.contact.email}`}
                    label={profile.contact.email}
                    icon={<Mail className="h-4 w-4 text-cyan-300" />}
                  />
                  <ResumeLink
                    href={profile.contact.linkedin}
                    label="LinkedIn"
                    icon={<Linkedin className="h-4 w-4 text-cyan-300" />}
                  />
                  <ResumeLink
                    href={profile.contact.github}
                    label="GitHub"
                    icon={<Github className="h-4 w-4 text-cyan-300" />}
                  />
                </div>
              </header>

              <Section id="summary" title="個人摘要">
                <p className="leading-relaxed text-slate-300">
                  具備四年以上 ERP 系統開發經驗。{profile.summary}
                </p>
              </Section>

              <Section id="skills" title="核心能力">
                <div className="flex flex-wrap gap-2">
                  {skills.map(skill => (
                    <span
                      key={skill}
                      className="rounded-full border border-slate-700/40 bg-slate-900/50 px-3 py-1 text-sm text-slate-200"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </Section>

              <Section id="experience" title="工作經驗">
                <div className="space-y-6">
                  <article className="rounded-2xl border border-cyan-500/20 bg-cyan-500/10 p-5">
                    <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
                      <div>
                        <p className="font-mono text-sm text-cyan-300">
                          目前職位
                        </p>
                        <h3 className="mt-2 text-xl font-semibold text-slate-100">
                          {currentJob.title}
                        </h3>
                        <p className="text-slate-200">{currentJob.company}</p>
                      </div>

                      <p className="text-left text-sm text-slate-400 md:text-right">
                        {currentJob.period}
                      </p>
                    </div>

                    <ol className="mt-5 space-y-2 leading-relaxed text-slate-300">
                      {currentJob.bullets.map((item, index) => (
                        <li key={item}>
                          {index + 1}. {item}
                        </li>
                      ))}
                    </ol>
                  </article>

                  <p className="text-sm text-slate-400">
                    {earlierExperienceSummary}
                  </p>

                  <Link
                    href="/experience"
                    className="inline-flex items-center gap-2 rounded-lg border border-cyan-500/40 bg-cyan-500/20 px-4 py-2 text-cyan-200 transition-colors hover:bg-cyan-500/30"
                  >
                    查看完整工作經驗
                    <ExternalLink className="h-4 w-4" />
                  </Link>
                </div>
              </Section>

              <Section id="achievements" title="技術成果">
                <div className="grid gap-4 md:grid-cols-2">
                  <article className="rounded-xl border border-slate-700/30 bg-slate-900/35 p-5">
                    <h3 className="mb-3 text-lg font-semibold text-slate-100">
                      Delphi 重複點擊防護
                    </h3>
                    <p className="leading-relaxed text-slate-300">
                      操作執行期間鎖定事件，避免快速連點重複寫入資料，並在例外發生後恢復操作狀態。
                    </p>
                  </article>

                  <article className="rounded-xl border border-slate-700/30 bg-slate-900/35 p-5">
                    <h3 className="mb-3 text-lg font-semibold text-slate-100">
                      跨系統資料異常排查
                    </h3>
                    <p className="leading-relaxed text-slate-300">
                      透過 ASCII 與資料欄位逐字分析，找出隱藏 CR/LF
                      字元造成的跨系統轉入異常，並完成資料清洗與防呆機制。
                    </p>
                  </article>
                </div>
              </Section>

              <Section id="education" title="教育背景">
                <div className="space-y-4 text-slate-300">
                  <div>
                    <h3 className="font-semibold text-slate-100">
                      國立彰化師範大學｜人工智慧科技應用碩士學位學程
                    </h3>
                    <p className="text-slate-400">2024/9 至 2026/6</p>
                    <p className="mt-2 text-sm leading-relaxed text-slate-300">
                      碩士論文口試已通過，目前持續進行論文修訂與學位審核程序，學位尚未完成核定。
                    </p>
                  </div>
                  <div>
                    <h3 className="font-semibold text-slate-100">
                      建國科技大學｜自動化工程系
                    </h3>
                    <p className="text-slate-400">2009/9 至 2013/6</p>
                  </div>
                </div>
              </Section>

              <Section id="certifications" title="專業證照與認證">
                <div className="grid gap-4 md:grid-cols-2">
                  {certificationGroups.map(group =>
                    group.id === "google-digital-marketing-analytics" ? (
                      <GoogleCertificationCard key={group.id} group={group} />
                    ) : (
                      <article
                        key={group.id}
                        data-testid="certification-group"
                        className="rounded-xl border border-slate-700/35 bg-slate-900/35 p-5"
                      >
                        <h3 className="mb-4 text-lg font-semibold text-slate-100">
                          {group.title}
                        </h3>
                        <div className="space-y-4">
                          {group.items && (
                            <ul className="space-y-2 text-sm leading-relaxed text-slate-300">
                              {group.items.map(item => (
                                <CertificationItemView
                                  key={item.id}
                                  item={item}
                                />
                              ))}
                            </ul>
                          )}

                          {group.subgroups?.map(subgroup => (
                            <section
                              key={subgroup.id}
                              className="space-y-2 border-t border-slate-700/30 pt-3 first:border-t-0 first:pt-0"
                            >
                              <h4 className="text-sm font-semibold text-cyan-200">
                                {subgroup.title}
                              </h4>
                              <ul className="space-y-2 text-sm leading-relaxed text-slate-300">
                                {subgroup.items.map(item => (
                                  <CertificationItemView
                                    key={item.id}
                                    item={item}
                                  />
                                ))}
                              </ul>
                            </section>
                          ))}
                        </div>
                      </article>
                    )
                  )}
                </div>
              </Section>
            </div>
          </div>

          <ScrollToTopButton onClick={scrollToTop} />
        </div>
      </div>
    </>
  );
}
