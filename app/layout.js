import "./globals.css";
import Nav from "@/components/Nav";

export const metadata = {
  title: "Patron — Kouassi Epiphane | Développeur Full-Stack & AI Engineer",
  description:
    "Portfolio de Patron (Epiphane Kouassi), développeur full-stack freelance et AI Engineer basé à Abidjan, spécialisé dans les SaaS pour le marché ivoirien et l'intégration d'API d'IA (Claude, OpenAI).",
};

export default function RootLayout({ children }) {
  return (
    <html lang="fr">
      <body className="bg-ink font-sans antialiased">
        <Nav />
        <div className="min-h-[calc(100vh-64px)]">{children}</div>
        <footer className="mx-auto max-w-5xl px-6 py-10">
          <p className="font-mono text-xs text-fog">
            Epiphane &quot;Patron&quot; Kouassi — Abidjan, Côte d&apos;Ivoire.
          </p>
        </footer>
      </body>
    </html>
  );
}
