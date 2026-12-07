export const metadata = {
  title: "Contact — Epiphane_Dev",
};

export default function Contact() {
  return (
    <main className="mx-auto max-w-3xl px-6 py-16 sm:py-24">
      <p className="font-mono text-xs uppercase tracking-widest text-mint">contact</p>
      <h1 className="mt-3 text-3xl font-bold text-chalk sm:text-4xl">
        Un projet SaaS ou une intégration IA en tête ?
      </h1>
      <p className="mt-4 max-w-lg text-[15px] leading-relaxed text-fog">
        Ouvert aux missions freelance et aux collaborations, à Abidjan ou à distance.
        Écris-moi directement, ou passe un appel.
      </p>

      <div className="mt-10 overflow-hidden rounded-lg border border-line bg-panel">
        <div className="flex items-center gap-2 border-b border-line px-4 py-3">
          <span className="h-3 w-3 rounded-full bg-[#FF5F57]" />
          <span className="h-3 w-3 rounded-full bg-[#FEBC2E]" />
          <span className="h-3 w-3 rounded-full bg-[#28C840]" />
          <span className="ml-3 font-mono text-xs text-fog">contact.sh</span>
        </div>
        <div className="space-y-4 px-6 py-8 font-mono text-sm">
          <div>
            <p className="text-mint">$ cat email.txt</p>
            <a
              href="mailto:kouassiepiphane80@gmail.com"
              className="mt-1 inline-block text-chalk underline decoration-line underline-offset-4 transition-colors hover:text-amber focus-ring"
            >
              kouassiepiphane80@gmail.com
            </a>
          </div>
          <div>
            <p className="text-mint">$ cat telephone.txt</p>
            <a
              href="tel:+2250715384292"
              className="mt-1 inline-block text-chalk underline decoration-line underline-offset-4 transition-colors hover:text-amber focus-ring"
            >
              +225 07 15 38 42 92
            </a>
          </div>
          <div>
            <p className="text-mint">$ cat localisation.txt</p>
            <p className="mt-1 text-fog">Abidjan, Côte d&apos;Ivoire — dispo à distance</p>
          </div>
        </div>
      </div>
    </main>
  );
}
