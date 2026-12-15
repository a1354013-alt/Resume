import { useEffect, useId, useMemo, useRef, useState } from "react";
import { ChevronDown, Search, X } from "lucide-react";
import { Link } from "wouter";
import { projects, type Project } from "@/data/projects";
import FeaturedProjectCard from "@/components/FeaturedProjectCard";
import ProjectDialog from "@/components/ProjectDialog";
import ProjectCard from "@/components/ProjectCard";
import SEOHead from "@/components/SEOHead";
import ScrollToTopButton from "@/components/ScrollToTopButton";
import { profile } from "@/data/profile";
import { useEscapeKey } from "@/hooks/useEscapeKey";

type TierFilter = "all" | "enterprise" | "flagship" | "selected";
type SortBy = "tier" | "name";

const tierOrder: Record<Project["tier"], number> = {
  enterprise: 0,
  flagship: 1,
  selected: 2,
};

const featuredProjects = projects
  .flatMap(project =>
    project.showcase ? [{ project, showcase: project.showcase }] : []
  )
  .sort((a, b) => a.showcase.order - b.showcase.order);

const tierOptions: Array<{ value: TierFilter; label: string }> = [
  { value: "all", label: "全部作品" },
  { value: "enterprise", label: "企業實戰專案" },
  { value: "flagship", label: "旗艦作品" },
  { value: "selected", label: "精選專案" },
];

export default function ProjectsPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedTier, setSelectedTier] = useState<TierFilter>("all");
  const [sortBy, setSortBy] = useState<SortBy>("tier");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [selectedTechs, setSelectedTechs] = useState<Set<string>>(new Set());
  const [showTechFilter, setShowTechFilter] = useState(false);

  const closeTimerRef = useRef<number | null>(null);
  const techFilterRef = useRef<HTMLDivElement>(null);
  const techFilterPanelId = useId();

  useEscapeKey(() => setShowTechFilter(false), showTechFilter);

  useEffect(() => {
    return () => {
      if (closeTimerRef.current != null) {
        window.clearTimeout(closeTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (!showTechFilter) return;

    const onMouseDown = (event: MouseEvent) => {
      if (!techFilterRef.current) return;
      const target = event.target;
      if (!(target instanceof Node)) return;
      if (techFilterRef.current.contains(target)) return;
      setShowTechFilter(false);
    };

    document.addEventListener("mousedown", onMouseDown);
    return () => document.removeEventListener("mousedown", onMouseDown);
  }, [showTechFilter]);

  const allTechnologies = useMemo(() => {
    const techs = new Set<string>();

    projects.forEach(project => {
      project.technologies.forEach(tech => techs.add(tech));
    });

    return Array.from(techs).sort((a, b) => a.localeCompare(b));
  }, []);

  const query = searchQuery.trim().toLowerCase();
  const hasFilters =
    query !== "" || selectedTier !== "all" || selectedTechs.size > 0;
  const filteredProjects = useMemo(() => {
    const filtered = projects.filter(project => {
      if (!hasFilters) return !project.showcase;
      if (selectedTier !== "all" && project.tier !== selectedTier) return false;
      for (const tech of selectedTechs) {
        if (!project.technologies.includes(tech)) return false;
      }
      if (!query) return true;

      const searchable = [
        project.name,
        project.tagline,
        project.role,
        project.metrics,
        project.details.problem,
        project.details.solution,
        project.details.contribution,
        ...project.technologies,
        ...project.details.highlights,
      ]
        .join(" ")
        .toLowerCase();

      return searchable.includes(query);
    });

    if (sortBy === "name") {
      return filtered.sort((a, b) => a.name.localeCompare(b.name));
    }

    return filtered.sort(
      (a, b) =>
        tierOrder[a.tier] - tierOrder[b.tier] || a.name.localeCompare(b.name)
    );
  }, [hasFilters, query, selectedTier, sortBy, selectedTechs]);

  const handleProjectClick = (project: Project) => {
    if (closeTimerRef.current != null) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }

    setSelectedProject(project);
    setIsDialogOpen(true);
  };

  const handleCloseDialog = () => {
    setIsDialogOpen(false);

    if (closeTimerRef.current != null) {
      window.clearTimeout(closeTimerRef.current);
    }

    closeTimerRef.current = window.setTimeout(() => {
      closeTimerRef.current = null;
      setSelectedProject(null);
    }, 300);
  };

  const toggleTech = (tech: string) => {
    setSelectedTechs(prev => {
      const next = new Set(prev);

      if (next.has(tech)) {
        next.delete(tech);
      } else {
        next.add(tech);
      }

      return next;
    });
  };

  const clearTechFilters = () => setSelectedTechs(new Set());

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <>
      <SEOHead
        title={`Projects | ${profile.name}`}
        description="Portfolio projects spanning enterprise implementation work, flagship builds, and selected supporting projects."
        canonicalPath="/projects"
      />

      <div className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 text-slate-100 page-fade-in">
        <div className="fixed inset-0 pointer-events-none">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_50%,rgba(59,130,246,0.1),transparent_50%)]" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_80%,rgba(20,184,166,0.08),transparent_50%)]" />
        </div>

        <div className="relative z-10">
          <nav className="sticky top-0 z-50 border-b border-cyan-500/10 bg-slate-950/60 backdrop-blur-md">
            <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
              <Link
                href="/"
                className="font-mono text-cyan-400 transition-colors hover:text-cyan-300"
              >
                首頁
              </Link>

              <h1 className="font-mono text-sm text-slate-400">Projects</h1>

              <div className="flex items-center gap-4">
                <Link
                  href="/resume"
                  className="font-mono text-xs text-slate-400 transition-colors hover:text-cyan-400"
                >
                  履歷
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

          <main className="mx-auto max-w-6xl px-4 py-8 sm:py-12">
            <section
              id="projects-overview"
              aria-label="代表案例"
              className="mb-14 scroll-mt-32"
            >
              <h2 className="mb-5 text-3xl font-bold md:text-4xl">
                工程作品與實作專案
              </h2>

              <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                {featuredProjects.map(({ project, showcase }) => (
                  <FeaturedProjectCard
                    key={project.id}
                    project={project}
                    showcase={showcase}
                    onOpen={handleProjectClick}
                  />
                ))}
              </div>
            </section>

            <section
              id="projects-list"
              aria-label="All projects"
              className="scroll-mt-32 border-t border-slate-700/50 pt-8"
            >
              <h2 className="mb-5 text-2xl font-semibold">全部作品</h2>
              <div id="projects-filter" className="mb-6 scroll-mt-32">
                <div className="grid grid-cols-2 gap-2 text-sm lg:grid-cols-[1fr_auto_auto_auto]">
                  <div className="relative col-span-2 lg:col-span-1">
                    <Search className="absolute left-3 top-3 h-4 w-4 text-slate-400" />
                    <input
                      value={searchQuery}
                      onChange={event => setSearchQuery(event.target.value)}
                      aria-label="Search projects"
                      placeholder="搜尋專案名稱、技術或描述..."
                      className="w-full rounded-lg border border-slate-700 bg-slate-950/60 h-10 pl-10 pr-3 text-slate-200 placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-cyan-500/30"
                    />
                  </div>

                  <select
                    value={selectedTier}
                    onChange={event =>
                      setSelectedTier(event.target.value as TierFilter)
                    }
                    aria-label="Tier"
                    className="w-full rounded-lg border border-slate-700 bg-slate-950/60 px-3 h-10 text-slate-200 focus:outline-none focus:ring-2 focus:ring-cyan-500/30"
                  >
                    {tierOptions.map(option => (
                      <option key={option.value} value={option.value}>
                        {option.label}
                      </option>
                    ))}
                  </select>

                  <select
                    value={sortBy}
                    onChange={event => setSortBy(event.target.value as SortBy)}
                    aria-label="Sort"
                    className="w-full rounded-lg border border-slate-700 bg-slate-950/60 px-3 h-10 text-slate-200 focus:outline-none focus:ring-2 focus:ring-cyan-500/30"
                  >
                    <option value="tier">排序：作品分類</option>
                    <option value="name">排序：名稱</option>
                  </select>
                  <div className="contents" ref={techFilterRef}>
                    <button
                      type="button"
                      onClick={() => setShowTechFilter(value => !value)}
                      aria-expanded={showTechFilter}
                      aria-controls={techFilterPanelId}
                      aria-label="Technologies filter"
                      className="col-span-full inline-flex h-10 items-center justify-center gap-2 rounded-lg border border-slate-700 bg-slate-900 px-3 text-cyan-300 lg:col-span-1 transition-colors hover:text-cyan-200"
                    >
                      技術篩選{" "}
                      {selectedTechs.size > 0 && `(${selectedTechs.size})`}
                      <ChevronDown
                        className={`h-4 w-4 transition-transform ${
                          showTechFilter ? "rotate-180" : ""
                        }`}
                      />
                    </button>

                    {showTechFilter && (
                      <div
                        id={techFilterPanelId}
                        className="col-span-full rounded-lg border border-slate-700/40 bg-slate-950/30 p-4"
                      >
                        <div className="flex flex-wrap gap-2">
                          {allTechnologies.map(tech => {
                            const active = selectedTechs.has(tech);

                            return (
                              <button
                                key={tech}
                                type="button"
                                onClick={() => toggleTech(tech)}
                                aria-pressed={active}
                                className={`rounded-full border px-3 py-1 text-sm transition-colors ${
                                  active
                                    ? "border-cyan-500/40 bg-cyan-500/20 text-cyan-200"
                                    : "border-slate-700/40 bg-slate-900/30 text-slate-300 hover:border-slate-600/60"
                                }`}
                              >
                                {tech}
                              </button>
                            );
                          })}

                          {selectedTechs.size > 0 && (
                            <button
                              type="button"
                              onClick={clearTechFilters}
                              className="inline-flex items-center gap-1 rounded-full border border-red-500/30 bg-red-500/15 px-3 py-1 text-sm text-red-200 transition-colors hover:bg-red-500/25"
                            >
                              清除 <X className="h-3 w-3" />
                            </button>
                          )}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
                <div className="mt-3 text-sm text-slate-400" role="status">
                  {hasFilters
                    ? `符合條件 ${filteredProjects.length} / ${projects.length} 件`
                    : `下方列出其餘 ${filteredProjects.length} 件作品，搜尋與篩選涵蓋全部 ${projects.length} 件。`}
                </div>
              </div>

              {filteredProjects.length === 0 ? (
                <div className="rounded-lg border border-slate-700/40 bg-slate-900/20 p-8 text-center text-slate-300">
                  找不到符合條件的專案，請調整搜尋或篩選條件。
                </div>
              ) : (
                <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                  {filteredProjects.map(project => (
                    <ProjectCard
                      key={project.id}
                      project={project}
                      onProjectClick={handleProjectClick}
                    />
                  ))}
                </div>
              )}
            </section>
          </main>

          <ProjectDialog
            project={selectedProject}
            isOpen={isDialogOpen}
            onClose={handleCloseDialog}
            onProjectChange={setSelectedProject}
          />

          {!isDialogOpen && <ScrollToTopButton onClick={scrollToTop} />}
        </div>
      </div>
    </>
  );
}
