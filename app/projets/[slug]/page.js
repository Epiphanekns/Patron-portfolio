import Link from "next/link";
import { notFound } from "next/navigation";
import { PROJECTS, getProject } from "@/lib/projects";

export function generateStaticParams() {
  return PROJECTS.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }) {
  const project = getProject(params.slug);
  if (!project) return {};
  return { title: `${project.name} — Epiphane_Dev` };
}

export default function ProjectDetail({ params }) {
  const project = getProject(params.slug);
  if (!project) notFound();

  return (
    <main className="mx-auto max-w-3xl px-6 py-16 sm:py-24">
      <Link
        href="/projets"
        className="font-mono text-sm text-fog transition-colors hover:text-chalk focus-ring"
      >
        ← tous les projets
      </Link>

      <div className="mt-6 flex flex-wrap items-center gap-3">
        <p className="font-mono text-xs text-fog">/projets/{project.slug}</p>
        <span className="rounded border border-amber/40 bg-amber/10 px-2 py-1 font-mono text-[11px] uppercase tracking-wide text-amber">
          {project.status}
        </span>
      </div>

      <h1 className="mt-3 text-3xl font-bold text-chalk sm:text-4xl">{project.name}</h1>
      <p className="mt-2 font-mono text-sm text-mint">{project.role}</p>

      <p className="mt-8 text-[15px] leading-relaxed text-fog">{project.long}</p>

      <div className="mt-10">
        <p className="font-mono text-xs uppercase tracking-widest text-mint">points clés</p>
        <ul className="mt-4 space-y-2">
          {project.highlights.map((h) => (
            <li key={h} className="flex gap-3 text-sm leading-relaxed text-fog">
              <span className="text-amber">▸</span>
              <span>{h}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-10">
        <p className="font-mono text-xs uppercase tracking-widest text-mint">stack</p>
        <ul className="mt-4 flex flex-wrap gap-2">
          {project.stack.map((t) => (
            <li
              key={t}
              className="rounded border border-line bg-panel2 px-3 py-1.5 font-mono text-xs text-fog"
            >
              {t}
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-16 border-t border-line pt-10">
        <Link
          href="/contact"
          className="inline-block rounded bg-amber px-5 py-2.5 font-mono text-sm font-medium text-ink transition-transform hover:-translate-y-0.5 focus-ring"
        >
          en discuter →
        </Link>
      </div>
    </main>
  );
}
