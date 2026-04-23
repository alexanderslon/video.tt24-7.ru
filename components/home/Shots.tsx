import Image from "next/image";

const shots = Array.from({ length: 24 }, (_, i) =>
  i === 1
    ? "/storage/.thumbs/preview238x178_b846671417ed093f73e8bb66190c94af.jpeg"
    : `/images/img/shots/.thumbs/preview238x178_${i + 1}.jpeg`
);

export function Shots() {
  return (
    <section className="section-pad relative overflow-hidden">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_80%_50%_at_50%_50%,_rgba(34,211,238,0.06),_transparent_70%)]"
      />
      <div className="container-page">
        <div className="text-center">
          <div className="text-xs font-semibold uppercase tracking-[0.3em] text-brand-400">
            Реальные объекты
          </div>
          <h2 className="mx-auto mt-3 max-w-3xl text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
            Кадры с камер, которые{" "}
            <span className="bg-gradient-to-r from-brand-300 to-brand-400 bg-clip-text text-transparent">
              мы установили
            </span>
          </h2>
        </div>

        <div className="mt-12 grid grid-cols-3 gap-2 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8">
          {shots.map((src, i) => (
            <div
              key={src + i}
              className="group relative aspect-[4/3] overflow-hidden rounded-lg border border-white/5 bg-night-900"
            >
              <Image
                src={src}
                alt={`Кадр ${i + 1}`}
                fill
                sizes="(min-width: 1024px) 12vw, 33vw"
                className="object-cover transition duration-500 group-hover:scale-110"
                unoptimized
              />
              <div className="absolute inset-0 bg-gradient-to-t from-night-950/60 via-transparent to-transparent opacity-80 transition group-hover:opacity-40" />
              <div className="absolute left-1.5 top-1.5 flex items-center gap-1 rounded-full bg-red-500/90 px-1.5 py-0.5 text-[8.5px] font-bold uppercase tracking-wider text-white shadow">
                <span className="h-1 w-1 rounded-full bg-white" />
                REC
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
