export default function PhotoCard() {
  return (
    <div className="w-full max-w-xl overflow-hidden rounded-lg border border-line bg-panel shadow-2xl shadow-black/40">
      <div className="flex items-center justify-between border-b border-line px-4 py-3">
        <span className="font-mono text-xs text-fog">image portfolio.jpeg</span>
        <span className="font-mono text-[11px] text-fog/70">1920×2560</span>
      </div>

      <div className="relative aspect-[4/5] w-full" style={{ filter: "grayscale(0.6)" }}>
        <img
          src="/images/image portfolio.jpeg"
          alt="Epiphane « Patron » Kouassi"
          className="h-full w-full object-cover object-top grayscale contrast-110 brightness-90"
        />
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "linear-gradient(155deg, rgba(255,122,41,0.25) 0%, rgba(10,12,16,0.15) 45%, rgba(62,207,142,0.2) 100%)",
            mixBlendMode: "color",
          }}
        />
        <div className="pointer-events-none absolute inset-0 bg-grid bg-grid opacity-[0.06]" />
      </div>
    </div>
  );
}
