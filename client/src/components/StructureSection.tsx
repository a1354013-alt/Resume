import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { Link } from "wouter";
import { showcaseProjects, type Project } from "@/data/projects";
import FeaturedProjectCard from "./FeaturedProjectCard";
import ProjectDialog from "./ProjectDialog";

export default function StructureSection() {
  const [selected, setSelected] = useState<Project | null>(null);
  return (
    <section
      id="structure"
      aria-labelledby="cases"
      className="portfolio-section"
    >
      <div className="container">
        <div className="mb-6 flex items-center justify-between">
          <h2 id="cases" className="portfolio-heading">
            代表案例
          </h2>
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 text-sm text-sky-300 hover:underline"
          >
            全部專案
            <ArrowRight size={16} />
          </Link>
        </div>
        <div className="grid gap-5 lg:grid-cols-3">
          {showcaseProjects.map(({ project, showcase }) => (
            <FeaturedProjectCard
              compact
              key={project.id}
              project={project}
              showcase={showcase}
              onOpen={setSelected}
            />
          ))}
        </div>
      </div>
      <ProjectDialog
        project={selected}
        isOpen={!!selected}
        onClose={() => setSelected(null)}
        onProjectChange={setSelected}
      />
    </section>
  );
}
