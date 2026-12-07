import SkillsRadar from "@/components/SkillsRadar";

export const metadata = {
  title: "À propos — Epiphane_Dev",
};

export default function APropos() {
  return (
    <main className="mx-auto max-w-3xl px-6 py-16 sm:py-24">
      <p className="font-mono text-xs uppercase tracking-widest text-mint">à propos</p>
      <h1 className="mt-3 text-3xl font-bold text-chalk sm:text-4xl">
        Du terrain à l&apos;API : un parcours construit projet après projet.
      </h1>

      <div className="mt-10 space-y-6 text-[15px] leading-relaxed text-fog">
        <p>
          Je m&apos;appelle Epiphane Kouassi, on m&apos;appelle Epiphane_Dev. Je suis étudiant en BTS
          Informatique, spécialisation développement d&apos;applications, et développeur
          full-stack freelance basé à Abidjan.
        </p>
        <p>
          Je me suis formé en autodidacte, projet après projet : d&apos;abord des affiches et
          maquettes en HTML/CSS, puis des sites complets, puis des applications full-stack avec
          Node.js et Next.js. Avant ça, j&apos;ai été Community Manager chez Orange Côte
          d&apos;Ivoire — une expérience qui m&apos;a appris à parler à un vrai public, pas
          seulement à écrire du code pour une machine.
        </p>
        <p>
          Aujourd&apos;hui je développe des SaaS pensés pour le marché ivoirien — paiement
          Mobile Money, WhatsApp comme canal, contraintes locales réelles plutôt que des cas
          d&apos;usage génériques. En parallèle, je construis mon profil d&apos;AI Engineer :
          pas la recherche ou l&apos;entraînement de modèles, mais l&apos;intégration concrète
          de l&apos;IA — Claude, OpenAI — dans des produits que des gens utilisent vraiment.
        </p>
        <p>
          La suite logique pour moi, c&apos;est de poursuivre mes études à l&apos;étranger après
          le BTS, pour approfondir ce que le terrain m&apos;a déjà appris.
        </p>
      </div>

      <div className="mt-16 border-t border-line pt-16">
        <p className="font-mono text-xs uppercase tracking-widest text-mint">stack</p>
        <h2 className="mt-3 text-2xl font-semibold text-chalk">Un profil, six axes.</h2>
        <p className="mt-3 max-w-xl text-sm text-fog">
          Le détail de chaque maîtrise est indiqué sous le graphique.
        </p>
        <div className="mt-10">
          <SkillsRadar />
        </div>
      </div>
    </main>
  );
}
