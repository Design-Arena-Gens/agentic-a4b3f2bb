import SceneShowcase from "@/components/SceneShowcase";

export default function Page() {
  return (
    <main className="relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(244,244,246,0.65),_transparent_70%)]" />
      <div className="relative mx-auto flex min-h-screen w-full max-w-6xl flex-col gap-32 px-6 pb-24 pt-24 md:px-10">
        <header className="flex flex-col items-center gap-6 text-center">
          <span className="font-display text-xs uppercase tracking-[0.6em] text-slate-500">
            Lookbook Visual Direction
          </span>
          <h1 className="font-display text-6xl tracking-tight text-slate-900 md:text-7xl">
            Elegansi Lembut Dalam Gerak
          </h1>
          <p className="max-w-2xl text-base text-slate-600 md:text-lg">
            Storyboard interaktif untuk memandu produksi konten fashion. Fokus pada langkah maju yang
            percaya diri, senyum natural, dan ekspresi lembut ala soft girl Korea dalam latar putih
            minimalis.
          </p>
        </header>

        <SceneShowcase />

        <footer className="flex flex-col items-center gap-4 text-center text-sm text-slate-500">
          <p>
            Detail pencahayaan, angin, dan gesture dirancang untuk menonjolkan tekstur dan motif
            busana.
          </p>
          <p>Storyboard ini siap sebagai referensi visual untuk tim produksi foto atau video.</p>
        </footer>
      </div>
    </main>
  );
}
