"use client";

import { useEffect, useRef, useState } from "react";

const LINES = [
  { prompt: "whoami", output: 'Epiphane "Patron" Kouassi — Développeur Full-Stack & AI Engineer' },
  {
    prompt: "cat focus.txt",
    output: "Intégration d'API IA (Claude, OpenAI) dans des produits SaaS pensés pour le marché ivoirien.",
  },
  { prompt: "ls disponibilite/", output: "freelance   ouvert-aux-missions   base-a-abidjan" },
];

export default function Terminal() {
  const [typed, setTyped] = useState([]);
  const [done, setDone] = useState(false);
  const reduced = useRef(false);

  useEffect(() => {
    reduced.current =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reduced.current) {
      setTyped(LINES.map((l) => ({ prompt: l.prompt, output: l.output })));
      setDone(true);
      return;
    }

    let cancelled = false;

    async function run() {
      for (let i = 0; i < LINES.length; i++) {
        const { prompt, output } = LINES[i];

        // type the prompt
        for (let c = 1; c <= prompt.length; c++) {
          if (cancelled) return;
          await sleep(22);
          setTyped((prev) => {
            const next = [...prev];
            next[i] = { prompt: prompt.slice(0, c), output: "", promptDone: false };
            return next;
          });
        }
        await sleep(200);
        setTyped((prev) => {
          const next = [...prev];
          next[i] = { ...next[i], promptDone: true };
          return next;
        });
        await sleep(150);
        setTyped((prev) => {
          const next = [...prev];
          next[i] = { ...next[i], output };
          return next;
        });
        await sleep(320);
      }
      if (!cancelled) setDone(true);
    }

    run();
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <div className="w-full max-w-xl rounded-lg border border-line bg-panel shadow-2xl shadow-black/40">
      <div className="flex items-center gap-2 border-b border-line px-4 py-3">
        <span className="h-3 w-3 rounded-full bg-[#FF5F57]" />
        <span className="h-3 w-3 rounded-full bg-[#FEBC2E]" />
        <span className="h-3 w-3 rounded-full bg-[#28C840]" />
        <span className="ml-3 font-mono text-xs text-fog">patron@abidjan: ~</span>
      </div>
      <div className="px-5 py-5 font-mono text-[13px] leading-relaxed sm:text-sm">
        {typed.map((line, i) => (
          <div key={i} className="mb-3 last:mb-0">
            <div className="flex flex-wrap items-baseline gap-x-2">
              <span className="text-mint">$</span>
              <span className="text-chalk">{line.prompt}</span>
              {!line.promptDone && <span className="caret h-4" />}
            </div>
            {line.output && (
              <p className="mt-1 pl-4 text-fog">
                {line.output}
              </p>
            )}
          </div>
        ))}
        {done && (
          <div className="flex items-baseline gap-2">
            <span className="text-mint">$</span>
            <span className="caret h-4" />
          </div>
        )}
      </div>
    </div>
  );
}

function sleep(ms) {
  return new Promise((res) => setTimeout(res, ms));
}
