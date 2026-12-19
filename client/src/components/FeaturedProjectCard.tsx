import { useCardEntrance } from "@/hooks/useCardEntrance";
import { ArrowUpRight } from "lucide-react";
import { Link } from "wouter";
import ProjectImageGallery from "@/components/ProjectImageGallery";
import type { Project } from "@/data/projects";

interface FeaturedProjectCardProps {
  compact?: boolean;
  project: Project;
  showcase: NonNullable<Project["showcase"]>;
  onOpen: (project: Project) => void;
}

export default function FeaturedProjectCard({
  project,
  showcase,
  compact = false,
  onOpen,
}: FeaturedProjectCardProps) {
  const primary = !compact && showcase.order === 1;
  const actionClass =
    "border border-sky-400/40 text-sky-200 hover:bg-sky-500/10 inline-flex w-fit items-center gap-2 rounded-md px-4 py-2.5 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-300";
  const action = (
    <>
      查看案例 <ArrowUpRight className="size-4" aria-hidden="true" />
    </>
  );

  const cardRef = useCardEntrance();
  return (
    <article
      ref={cardRef}
      className={`rounded-2xl border border-slate-700/70 bg-slate-900/75 p-5 portfolio-project ${primary ? "grid gap-5 md:col-span-2 lg:grid-cols-[4fr_5fr] lg:items-center lg:gap-8 lg:p-7" : compact ? "flex flex-col gap-5 md:max-lg:grid md:max-lg:grid-cols-2 md:max-lg:items-center" : "flex flex-col gap-5"}`}
    >
      <div className="flex flex-1 flex-col">
        <span className="mb-2 text-xs font-semibold text-slate-400">
          {showcase.focus}
        </span>
        <h3
          className={
            primary
              ? "text-2xl font-bold text-white sm:text-3xl"
              : "text-xl font-bold text-white"
          }
        >
          {compact ? project.name.split(" — ")[0] : project.name}
        </h3>
        <dl
          className={`mt-4 space-y-3 text-sm leading-relaxed text-slate-200 ${primary ? "sm:text-base" : ""}`}
        >
          <div>
            <dt className="text-xs font-semibold text-sky-300">問題</dt>
            <dd className="mt-1">{showcase.problem}</dd>
          </div>
          <div>
            <dt className="text-xs font-semibold text-sky-300">我的貢獻</dt>
            <dd className="mt-1">{showcase.contribution}</dd>
          </div>
          <div>
            <dt className="text-xs font-semibold text-sky-300">成果</dt>
            <dd className="mt-1">{showcase.result}</dd>
          </div>
        </dl>
        <ul aria-label="主要技術" className="mt-auto flex flex-wrap gap-2 pt-4">
          {showcase.technologies.map(technology => (
            <li
              key={technology}
              className="rounded-md border border-slate-600/60 bg-slate-950/40 px-2 py-1 text-xs text-slate-300"
            >
              {technology}
            </li>
          ))}
        </ul>
        <div className="pt-5">
          {project.casePath ? (
            <Link
              href={project.casePath}
              aria-label={`查看案例：${project.name}`}
              className={actionClass}
            >
              {action}
            </Link>
          ) : (
            <button
              type="button"
              onClick={() => onOpen(project)}
              aria-label={`查看案例：${project.name}`}
              className={actionClass}
            >
              {action}
            </button>
          )}
        </div>
      </div>
      <ProjectImageGallery
        images={project.images?.slice(0, 1)}
        projectName={project.name}
        heightClassName={primary ? "aspect-[2/1]" : "aspect-video"}
        fit="contain"
        className={
          compact
            ? "order-first shrink-0 rounded-lg bg-slate-950/70"
            : "shrink-0 rounded-lg border border-slate-600/35 bg-slate-950/70"
        }
      />
    </article>
  );
}
