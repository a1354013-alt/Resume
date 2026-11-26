import { ArrowDown, ArrowLeft, ArrowRight, CornerDownLeft } from "lucide-react";
import { Link } from "wouter";
import PageNavbar from "@/components/PageNavbar";
import ProjectImageGallery from "@/components/ProjectImageGallery";
import SEOHead from "@/components/SEOHead";
import { profile } from "@/data/profile";
import { approvalCasePath } from "@/data/projectCasePaths";
import { projects } from "@/data/projects";

const project = projects.find(item => item.casePath === approvalCasePath)!;

const summary = [
  { label: "原本的問題", content: project.details.problem },
  {
    label: "我負責的部分",
    content:
      "我設計簽核狀態流轉與角色權限，並實作重複簽核防護、進度與歷程查詢。",
  },
  { label: "完成的成果", content: project.metrics },
];

const decisions = [
  {
    label: "核准",
    content: "移到下一關，最後一關核准後完成簽核。",
  },
  {
    label: "退簽",
    content: "退回指定關卡，重設該關起的簽核標記，以便重新處理。",
  },
];

export default function ApprovalCasePage() {
  return (
    <>
      <SEOHead
        title={`${project.name} | ${profile.name}`}
        description={project.metrics}
        canonicalPath={approvalCasePath}
      />

      <div className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 text-slate-100 page-fade-in">
        <PageNavbar currentPage="projects" />

        <main className="mx-auto max-w-6xl px-4 pb-16 pt-8 sm:px-6 sm:pt-12">
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 rounded text-sm font-medium text-cyan-300 hover:text-cyan-100 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-300"
          >
            <ArrowLeft className="size-4" aria-hidden="true" /> 返回作品列表
          </Link>

          <header className="mt-5 rounded-2xl border border-cyan-400/25 bg-gradient-to-br from-cyan-950/60 via-slate-900 to-slate-950 p-5 sm:p-8">
            <h1 className="text-3xl font-bold text-white sm:text-4xl">
              {project.name}
            </h1>
            <dl className="mt-5 grid gap-4 md:grid-cols-3 md:gap-5">
              {summary.map(item => (
                <div
                  key={item.label}
                  className="border-l-2 border-cyan-400/45 pl-3 sm:pl-4"
                >
                  <dt className="text-sm font-semibold text-cyan-200">
                    {item.label}
                  </dt>
                  <dd className="mt-1.5 text-sm leading-relaxed text-slate-200 sm:text-base">
                    {item.content}
                  </dd>
                </div>
              ))}
            </dl>
          </header>

          <section aria-labelledby="approval-flow" className="mt-10 sm:mt-14">
            <h2
              id="approval-flow"
              className="text-2xl font-semibold text-white"
            >
              簽核流程與狀態流轉
            </h2>
            <figure className="mt-4 rounded-2xl border border-slate-700/70 bg-slate-950/65 p-4 sm:p-6">
              <div className="grid gap-3 sm:grid-cols-[minmax(0,1fr)_auto_minmax(0,1.6fr)] sm:items-center">
                <div className="rounded-lg border border-slate-700 bg-slate-900 p-4">
                  <p className="font-semibold text-white">送出申請</p>
                  <p className="mt-1 text-sm text-slate-300">
                    進入待簽核流程。
                  </p>
                </div>
                <ArrowDown
                  className="mx-auto size-5 text-cyan-300 sm:-rotate-90"
                  aria-hidden="true"
                />
                <div className="rounded-lg border border-cyan-400/35 bg-cyan-950/50 p-4">
                  <p className="font-semibold text-cyan-100">目前關卡審核</p>
                  <p className="mt-1 text-sm text-slate-300">
                    依角色權限與目前狀態檢查能否執行簽核操作。
                  </p>
                </div>
              </div>
              <ArrowDown
                className="mx-auto mt-3 size-5 text-cyan-300 sm:ml-auto sm:mr-[calc(25%-0.625rem)]"
                aria-hidden="true"
              />
              <div
                className="mx-[25%] hidden h-3 border-x border-t border-cyan-400/45 sm:block"
                aria-hidden="true"
              />
              <div className="mt-3 grid gap-3 sm:mt-0 sm:grid-cols-2">
                {decisions.map(({ label, content }) => (
                  <div
                    key={label}
                    className="flex items-start gap-3 rounded-lg border border-slate-700 bg-slate-900 p-4"
                  >
                    {label === "核准" ? (
                      <ArrowRight
                        className="size-5 shrink-0 text-emerald-300"
                        aria-hidden="true"
                      />
                    ) : (
                      <CornerDownLeft
                        className="size-5 shrink-0 text-amber-300"
                        aria-hidden="true"
                      />
                    )}
                    <div>
                      <p className="font-semibold text-white">{label}</p>
                      <p className="mt-1 text-sm text-slate-300">{content}</p>
                    </div>
                  </div>
                ))}
              </div>
              <figcaption className="mt-4 text-sm leading-relaxed text-slate-400">
                同一份單據可經過多個關卡，簽核歷程可用來查詢各關的處理結果。
              </figcaption>
            </figure>
          </section>

          <section
            aria-labelledby="approval-screens"
            className="mt-10 sm:mt-14"
          >
            <h2
              id="approval-screens"
              className="text-2xl font-semibold text-white"
            >
              簽核操作畫面
            </h2>
            <p className="mt-2 text-sm text-slate-400">畫面已去識別化。</p>
            <div className="mt-4 grid gap-5 md:grid-cols-2">
              {project.images?.map(image => (
                <figure
                  key={image.src}
                  className="overflow-hidden rounded-xl border border-slate-700/70 bg-slate-950/65"
                >
                  <ProjectImageGallery
                    images={[image]}
                    projectName={project.name}
                    tier={project.tier}
                    heightClassName="aspect-video"
                    fit="contain"
                  />
                  <figcaption className="border-t border-slate-700/70 px-4 py-3 text-sm leading-relaxed text-slate-300">
                    {image.caption}
                  </figcaption>
                </figure>
              ))}
            </div>
          </section>
        </main>
      </div>
    </>
  );
}
