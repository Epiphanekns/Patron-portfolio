import Link from "next/link";
import Terminal from "@/components/Terminal";
import PhotoCard from "@/components/PhotoCard";
import SkillsRadar from "@/components/SkillsRadar";
import { PROJECTS } from "@/lib/projects";

const FEATURED_SLUGS = ["marketplace-multi-boutiques", "e-service-korhogo", "epihub"];

export default function Home() {
  const featured = PROJECTS.filter((p) => FEATURED_SLUGS.includes(p.slug));

  return (
    <main id="top" className="mx-auto max-w-5xl px-6">
      {/* HERO */}
      <section className="grid gap-12 py-20 sm:py-28 lg:grid-cols-[1.1fr_1fr] lg:items-center">
        <div>
          <p className="font-mono text-sm text-mint">bienvenue —</p>
          <h1 className="mt-3 text-4xl font-bold leading-tight text-chalk text-glow sm:text-5xl">
            Je construis des produits,
            <br />
            pas des maquettes.
          </h1>
          <p className="mt-6 max-w-md text-base leading-relaxed text-fog">
            Développeur full-stack freelance basé à Abidjan, en train de me spécialiser comme{" "}
            <span className="text-chalk">AI Engineer</span> : intégrer les API de Claude et
            d&apos;OpenAI dans de vrais produits SaaS, pour le marché ivoirien.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              href="/projets"
              className="rounded bg-amber px-5 py-2.5 font-mono text-sm font-medium text-ink transition-transform hover:-translate-y-0.5 focus-ring"
            >
              voir les projets
            </Link>
            <Link
              href="/contact"
              className="rounded border border-line px-5 py-2.5 font-mono text-sm text-fog transition-colors hover:border-fog/50 hover:text-chalk focus-ring"
            >
              me contacter
            </Link>
          </div>
        </div>

        <div className="flex flex-col gap-6">
          <PhotoCard />
          <Terminal />
        </div>
      </section>

      {/* SKILLS RADAR */}
      <section className="border-t border-line py-20">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-mint">stack</p>
            <h2 className="mt-3 text-2xl font-semibold text-chalk sm:text-3xl">
              Un profil, six axes.
            </h2>
          </div>
          <Link
            href="/a-propos"
            className="font-mono text-sm text-fog transition-colors hover:text-chalk focus-ring"
          >
            le parcours complet →
          </Link>
        </div>
        <p className="mt-3 max-w-xl text-sm text-fog">
          Survole un point ou une ligne pour voir le détail.
        </p>
        <div className="mt-10">
          <SkillsRadar />
        </div>
      </section>

      {/* FEATURED PROJECTS */}
      <section className="border-t border-line py-20">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-mint">projets</p>
            <h2 className="mt-3 text-2xl font-semibold text-chalk sm:text-3xl">
              Trois projets en vedette.
            </h2>
          </div>
          <Link
            href="/projets"
            className="font-mono text-sm text-fog transition-colors hover:text-chalk focus-ring"
          >
            tous les projets →
          </Link>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-3">
          {featured.map((p) => (
            <Link
              key={p.slug}
              href={`/projets/${p.slug}`}
              className="group rounded-lg border border-line bg-panel p-5 transition-colors hover:border-amber/40 focus-ring"
            >
              <p className="font-mono text-xs text-fog">/projets/{p.slug}</p>
              <h3 className="mt-2 font-semibold text-chalk">{p.name}</h3>
              <p className="mt-2 text-sm leading-relaxed text-fog">{p.description}</p>
              <span className="mt-4 inline-block font-mono text-xs text-amber opacity-0 transition-opacity group-hover:opacity-100">
                voir le détail →
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* CONTACT TEASER */}
      <section className="border-t border-line py-20">
        <div className="rounded-lg border border-line bg-panel px-6 py-10 sm:px-10 sm:py-14">
          <p className="font-mono text-xs uppercase tracking-widest text-mint">contact</p>
          <h2 className="mt-3 max-w-lg text-2xl font-semibold text-chalk sm:text-3xl">
            Un projet SaaS ou une intégration IA en tête ?
          </h2>
          <p className="mt-4 max-w-md text-sm leading-relaxed text-fog">
            Ouvert aux missions freelance et aux collaborations, à Abidjan ou à distance.
          </p>
          <Link
            href="/contact"
            className="mt-8 inline-block rounded bg-amber px-5 py-2.5 font-mono text-sm font-medium text-ink transition-transform hover:-translate-y-0.5 focus-ring"
          >
            me contacter →
          </Link>
        </div>
      </section>
    </main>
  );
}
