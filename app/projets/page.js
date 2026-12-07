import ProjectCard from "@/components/ProjectCard";
import { PROJECTS } from "@/lib/projects";

export const metadata = {
  title: "Projets — Epiphane_Dev",
};

export default function Projets() {
  return (
    <main className="mx-auto max-w-5xl px-6 py-16 sm:py-24">
      <p className="font-mono text-xs uppercase tracking-widest text-mint">projets</p>
      <h1 className="mt-3 text-3xl font-bold text-chalk sm:text-4xl">
        Une sélection, pas un catalogue.
      </h1>
      <p className="mt-4 max-w-xl text-sm text-fog">
        Quelques-uns des projets les plus aboutis parmi ceux menés en freelance ou en solo.
        Clique sur un projet pour le détail.
      </p>

      <div className="mt-10 grid gap-5 sm:grid-cols-2">
        {PROJECTS.map((p, i) => (
          <ProjectCard key={p.slug} index={i} {...p} />
        ))}
      </div>
    </main>
  );
}
