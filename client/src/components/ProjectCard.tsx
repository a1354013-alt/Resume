import { useCardEntrance } from "@/hooks/useCardEntrance";
import { ArrowUpRight } from "lucide-react";
import { Link } from "wouter";
import ProjectImageGallery from "@/components/ProjectImageGallery";
import type { Project } from "@/data/projects";

interface ProjectCardProps {
  project: Project;

  onProjectClick: (project: Project) => void;
}

export default function ProjectCard({
  project,
  onProjectClick,
}: ProjectCardProps) {
  const imageCount = project.images?.length ?? 0;
  const actionClass =
    "text-left transition-colors after:absolute after:inset-0 after:z-20 after:rounded-2xl hover:text-cyan-300 focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:outline-cyan-300";

  const cardRef = useCardEntrance();
  return (
    <article
      ref={cardRef}
      className="relative flex min-w-0 flex-col rounded-2xl border border-slate-700/70 bg-slate-900/75 p-4 portfolio-project sm:p-5"
    >
      {/* The heading action covers the card. The full gallery is available in the detail view. */}
      <div className="relative" inert>
        <ProjectImageGallery
          images={project.images?.slice(0, 1)}
          projectName={project.name}
          heightClassName="aspect-video"
          fit="contain"
          className="rounded-lg bg-slate-950/70"
        />
        {imageCount > 1 && (
          <span className="absolute bottom-2 right-2 rounded-full border border-white/15 bg-slate-950/85 px-2.5 py-1 text-xs tabular-nums text-slate-100 backdrop-blur-sm">
            1 / {imageCount} 張畫面
          </span>
        )}
      </div>
      <div className="mb-2 mt-4 flex items-center gap-3 text-xs">
        <span className="rounded bg-slate-800 px-2 py-1 font-semibold text-slate-200">
          {project.tierLabel}
        </span>
        <span className="text-slate-400">
          {getCategoryLabel(project.category)}
        </span>
        <ArrowUpRight
          className="ml-auto size-4 text-cyan-300"
          aria-hidden="true"
        />
      </div>
      <h3 className="text-xl font-bold text-white">
        {project.casePath ? (
          <Link
            href={project.casePath}
            aria-label={`查看案例：${project.name}`}
            className={actionClass}
          >
            {project.name}
          </Link>
        ) : (
          <button
            type="button"
            onClick={() => onProjectClick(project)}
            aria-label={`Open project: ${project.name}`}
            className={actionClass}
          >
            {project.name}
          </button>
        )}
      </h3>
      <p className="mt-1 text-sm leading-relaxed text-slate-300">
        {project.tagline}
      </p>
      <p className="mt-4 border-l-2 border-cyan-400/60 pl-3 text-sm font-medium leading-relaxed text-cyan-200">
        {project.metrics}
      </p>
      <ul className="my-4 list-disc space-y-1 pl-5 text-sm leading-relaxed text-slate-300 marker:text-slate-500">
        {project.details.highlights.slice(0, 3).map(highlight => (
          <li key={highlight}>{highlight}</li>
        ))}
      </ul>
      <ul
        aria-label="使用技術"
        className="mt-auto flex flex-wrap gap-2 border-t border-slate-700/60 pt-4"
      >
        {project.technologies.map(tech => (
          <li
            key={tech}
            className="rounded-md border border-slate-600/60 bg-slate-950/40 px-2 py-1 text-xs text-slate-300"
          >
            {tech}
          </li>
        ))}
      </ul>
    </article>
  );
}

function getCategoryLabel(category: Project["category"]) {
  switch (category) {
    case "enterprise":
      return "企業 / ERP";
    case "ai":
      return "AI / ML";
    case "learning":
      return "學習";
    default:
      return category;
  }
}
