export function UnderConstructionOverlay() {
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-[#0D1424]/95 px-6 text-center text-white backdrop-blur-sm">
      <div className="max-w-xl">
        <p className="mb-5 text-xs font-bold uppercase tracking-[0.3em] text-[#F56900]">
          Keyline Growth Partners Limited
        </p>
        <h1 className="font-display text-4xl font-bold tracking-tight sm:text-6xl">
          Website under construction
        </h1>
        <p className="mx-auto mt-6 max-w-md text-base leading-relaxed text-slate-300 sm:text-lg">
          We&apos;re putting the finishing touches on our website. Please check back soon.
        </p>
      </div>
    </div>
  );
}
