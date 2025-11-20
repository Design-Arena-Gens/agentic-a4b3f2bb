const corridorLights = [
  "#ffffff",
  "#f7f7f8",
  "#f1f1f5",
  "#e9e9ef"
];

function CorridorLightStrip({
  index
}: {
  index: number;
}) {
  return (
    <span
      className="h-1.5 w-20 rounded-full transition-opacity duration-500"
      style={{
        background: `linear-gradient(90deg, rgba(224,227,236,0.4) 0%, ${corridorLights[index % corridorLights.length]} 100%)`,
        opacity: 0.7 - index * 0.08
      }}
    />
  );
}

function StudioBackdrop() {
  return (
    <div className="relative flex size-full items-center justify-center overflow-hidden rounded-[3rem] bg-gradient-to-br from-white via-porcelain to-[#fdfafa] px-6 py-10 shadow-[0_30px_60px_-32px_rgba(148,163,184,0.55)]">
      <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-white/80 via-white/40 to-transparent" />
      <div className="absolute inset-y-14 left-16 w-24 rounded-full bg-white/40 blur-3xl" />
      <div className="absolute inset-y-20 right-16 w-24 rounded-full bg-white/35 blur-3xl" />
      <div className="grainy absolute inset-10 rounded-[2.5rem] border border-white/60 bg-white/85 shadow-inner"></div>

      <div className="relative z-10 flex w-full max-w-xl flex-col gap-4 text-center">
        <h3 className="font-display text-4xl tracking-tight text-slate-800">
          Studio Putih Minimal
        </h3>
        <p className="text-base text-slate-600">
          Langkah maju yang anggun, sambil memegang ujung baju untuk menunjukkan detail bahan
          bertekstur lembut. Senyum natural menambah kesan hangat dan humanis.
        </p>
        <div className="relative mx-auto mt-3 h-72 w-48 animate-stepForward">
          <div className="absolute inset-0 rounded-[2.5rem] bg-gradient-to-b from-[#fefefe] via-[#f5f5f7] to-[#ececf0] soft-shadow" />
          <div className="absolute inset-x-6 bottom-6 h-48 rounded-[2.5rem] bg-gradient-to-b from-[#eacfd3] via-[#f7dfe4] to-[#fef2f4] animate-sway" />
          <div className="absolute inset-x-10 bottom-12 h-40 rounded-[2rem] bg-gradient-to-br from-[#f5f5f7] via-white to-[#fdf7f7]" />
          <div className="absolute inset-x-[3.4rem] bottom-28 h-20 rounded-full bg-gradient-to-b from-[#f1d7dc] via-[#f7e4e8] to-[#fbeff2]" />
          <div className="absolute left-1/2 top-10 h-16 w-16 -translate-x-1/2 rounded-full bg-gradient-to-br from-[#f8dce1] via-white to-[#fbeff2]" />
          <div className="absolute inset-x-12 top-24 h-14 rounded-full border border-white/70 bg-white/70 backdrop-blur">
            <span className="absolute -left-12 top-4 h-8 w-12 rounded-full bg-white/70" />
            <span className="absolute -right-10 top-5 h-6 w-10 rounded-full bg-white/40" />
          </div>
          <div className="absolute inset-x-10 top-40 h-12 rounded-full border border-white/70 bg-white/70">
            <span className="absolute -left-12 top-3 h-8 w-10 rounded-full bg-white/70" />
          </div>
        </div>
      </div>
    </div>
  );
}

function CorridorScene() {
  return (
    <div className="relative flex size-full items-center justify-center overflow-hidden rounded-[3rem] bg-gradient-to-br from-[#fdfcfd] via-[#f4f5f9] to-[#ebedf5] px-6 py-10 shadow-[0_30px_60px_-32px_rgba(100,116,139,0.55)]">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(255,255,255,0.75),_transparent_70%)]" />
      <div className="absolute inset-0 subtle-vignette" />
      <div className="absolute inset-y-16 left-1/2 w-[1px] -translate-x-1/2 bg-gradient-to-b from-transparent via-white/60 to-transparent" />
      <div className="absolute inset-y-0 left-[12%] w-[1px] bg-white/30" />
      <div className="absolute inset-y-0 right-[12%] w-[1px] bg-white/30" />

      <div className="absolute inset-x-8 top-16 flex flex-col items-center gap-4 opacity-70">
        {Array.from({ length: 6 }).map((_, idx) => (
          <CorridorLightStrip key={idx} index={idx} />
        ))}
      </div>

      <div className="relative z-10 flex w-full max-w-4xl items-center gap-12 px-4">
        <div className="relative h-80 w-60 flex-none">
          <div className="absolute inset-0 overflow-hidden rounded-[3rem] bg-gradient-to-b from-[#fefefe] via-[#f7f7f9] to-[#eaecf6] soft-shadow animate-corridorWalk">
            <div className="absolute inset-x-10 bottom-10 h-48 rounded-[2.5rem] bg-gradient-to-b from-[#c9d9f7] via-[#d9e5fb] to-[#edf2fe] animate-sway delay-200" />
            <div className="absolute inset-x-14 bottom-14 h-40 rounded-[2rem] bg-gradient-to-br from-[#f0f2fd] via-white to-[#eceffb]" />
            <div className="absolute inset-x-16 bottom-24 h-20 rounded-full bg-gradient-to-br from-[#d5e1fb] via-[#e5edff] to-[#f4f6ff]" />
            <div className="absolute inset-x-[3.75rem] top-16 h-14 rounded-full border border-white/60 bg-white/65 backdrop-blur" />
            <div className="absolute inset-x-[3rem] top-32 h-12 rounded-full border border-white/55 bg-white/60" />
            <div className="absolute inset-x-[3rem] bottom-20 h-10 rounded-full bg-[#d9e3fb]/50" />
          </div>
          <div className="absolute left-1/2 top-6 h-16 w-16 -translate-x-1/2 rounded-full bg-gradient-to-br from-[#dbe3fb] via-white to-[#f0f3ff]" />
        </div>

        <div className="flex flex-col gap-4 text-left">
          <h3 className="font-display text-4xl tracking-tight text-slate-800">
            Koridor Putih Berangin
          </h3>
          <p className="text-base text-slate-600">
            Gerakan lambat dengan angin lembut yang membuat busana jatuh mengikuti siluet tubuh.
            Putaran kecil memperlihatkan permainan motif dan bahan ala soft girl Korea.
          </p>
          <div className="flex flex-wrap gap-2 text-sm text-slate-500">
            <span className="rounded-full bg-white/90 px-3 py-1 shadow-sm backdrop-blur">
              angin lembut
            </span>
            <span className="rounded-full bg-white/90 px-3 py-1 shadow-sm backdrop-blur">
              koridor minimalis
            </span>
            <span className="rounded-full bg-white/90 px-3 py-1 shadow-sm backdrop-blur">
              gaya soft girl
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function SceneShowcase() {
  return (
    <section className="flex flex-col gap-20">
      <div className="flex w-full flex-col gap-5 text-center">
        <span className="font-display text-sm uppercase tracking-[0.4em] text-slate-500">
          Fashion Storyboard
        </span>
        <h2 className="font-display text-5xl tracking-tight text-slate-900">
          Soft Girl Movement Visuals
        </h2>
        <p className="mx-auto max-w-2xl text-sm text-slate-600">
          Dua adegan yang menangkap esensi gaya soft girl Korea: studio putih elegan dan koridor
          minimalis dengan hembusan angin tipis. Dirancang untuk membantu tim fashion melihat detail
          bahan, gerak, dan suasana yang diinginkan.
        </p>
      </div>

      <div className="grid gap-10 lg:grid-cols-2">
        <div className="flex items-stretch">
          <StudioBackdrop />
        </div>
        <div className="flex items-stretch">
          <CorridorScene />
        </div>
      </div>
    </section>
  );
}
