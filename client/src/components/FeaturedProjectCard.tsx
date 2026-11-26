import { ArrowUpRight } from "lucide-react";
import { Link } from "wouter";
import ProjectImageGallery from "@/components/ProjectImageGallery";
import type { Project } from "@/data/projects";

interface FeaturedProjectCardProps {
  project: Project;
  showcase: NonNullable<Project["showcase"]>;
  onOpen: (project: Project) => void;
}

export default function FeaturedProjectCard({
  project,
  showcase,
  onOpen,
}: FeaturedProjectCardProps) {
  const primary = showcase.order === 1;
  const actionClass =
    "inline-flex w-fit items-center gap-2 rounded-md px-4 py-2.5 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-300";
  const action = (
    <>
      查看案例 <ArrowUpRight className="size-4" aria-hidden="true" />
    </>
  );

  return (
    <article
      className={
        primary
          ? "grid gap-5 rounded-2xl border border-cyan-400/35 bg-gradient-to-br from-cyan-950/70 via-slate-900 to-slate-950 p-5 shadow-xl shadow-cyan-950/30 md:col-span-2 lg:grid-cols-[4fr_5fr] lg:items-center lg:gap-8 lg:p-7"
          : "flex flex-col gap-5 rounded-2xl border border-slate-700/70 bg-slate-900/70 p-5"
      }
    >
      <div className="flex flex-1 flex-col">
        <h3
          className={
            primary
              ? "text-2xl font-bold text-white sm:text-3xl"
              : "text-xl font-bold text-white"
          }
        >
          {project.name}
        </h3>
        <dl
          className={`mt-4 space-y-3 text-sm leading-relaxed text-slate-200 ${primary ? "sm:text-base" : ""}`}
        >
          <div>
            <dt className="text-xs font-semibold text-cyan-300">我的貢獻</dt>
            <dd className="mt-1">{showcase.contribution}</dd>
          </div>
          <div>
            <dt className="text-xs font-semibold text-cyan-300">成果</dt>
            <dd className="mt-1">{showcase.result}</dd>
          </div>
        </dl>
        <ul aria-label="主要技術" className="mt-4 flex flex-wrap gap-2">
          {showcase.technologies.map(technology => (
            <li
              key={technology}
              className="rounded-md border border-slate-600/60 bg-slate-950/40 px-2 py-1 text-xs text-slate-300"
            >
              {technology}
            </li>
          ))}
        </ul>
        <div className="mt-auto pt-5">
          {project.casePath ? (
            <Link
              href={project.casePath}
              aria-label={`查看案例：${project.name}`}
              className={`${actionClass} bg-cyan-300 text-slate-950 hover:bg-cyan-200`}
            >
              {action}
            </Link>
          ) : (
            <button
              type="button"
              onClick={() => onOpen(project)}
              aria-label={`查看案例：${project.name}`}
              className={`${actionClass} border border-cyan-500/40 text-cyan-200 hover:bg-cyan-500/15`}
            >
              {action}
            </button>
          )}
        </div>
      </div>
      <ProjectImageGallery
        images={project.images?.slice(0, 1)}
        projectName={project.name}
        tier={project.tier}
        heightClassName={primary ? "aspect-[2/1]" : "aspect-[2.4]"}
        fit={primary ? "contain" : "cover-top"}
        className="shrink-0 rounded-lg border border-slate-600/35 bg-slate-950/70"
      />
    </article>
  );
}
