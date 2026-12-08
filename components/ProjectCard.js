import Link from "next/link";

const STATUS_STYLES = {
  "en ligne": "border-mint/40 text-mint bg-mint/10",
  "en développement": "border-amber/40 text-amber bg-amber/10",
  mvp: "border-amber/40 text-amber bg-amber/10",
  "backend prêt": "border-amber/40 text-amber bg-amber/10",
  "multi-plateforme": "border-mint/40 text-mint bg-mint/10", publié: "border-mint/40 text-mint bg-mint/10",
};

export default function ProjectCard({ name, slug, status, description, stack }) {
  const statusClass = STATUS_STYLES[status.toLowerCase()] || "border-fog/30 text-fog bg-white/5";

  return (
    <Link
      href={`/projets/${slug}`}
      className="group block rounded-lg border border-line bg-panel p-6 transition-colors hover:border-amber/40 focus-ring"
    >
      <div className="mb-4 flex items-start justify-between gap-3">
        <div>
          <p className="font-mono text-xs text-fog">/projets/{slug}</p>
          <h3 className="mt-1 text-lg font-semibold text-chalk">{name}</h3>
        </div>
        <span
          className={`shrink-0 rounded border px-2 py-1 font-mono text-[11px] uppercase tracking-wide ${statusClass}`}
        >
          {status}
        </span>
      </div>

      <p className="text-sm leading-relaxed text-fog">{description}</p>

      <ul className="mt-4 flex flex-wrap gap-2">
        {stack.map((t) => (
          <li
            key={t}
            className="rounded border border-line bg-panel2 px-2 py-1 font-mono text-[11px] text-fog"
          >
            {t}
          </li>
        ))}
      </ul>

      <span className="mt-4 inline-block font-mono text-xs text-amber opacity-0 transition-opacity group-hover:opacity-100">
        voir le détail →
      </span>
    </Link>
  );
}
