export default function Home() {
  return (
    <main className="min-h-screen bg-background text-foreground px-6 py-16 sm:px-12 sm:py-24">
      <div className="mx-auto max-w-5xl space-y-16">
        <header className="space-y-4">
          <p className="font-body text-xs uppercase tracking-[0.2em] text-muted-foreground">
            Art Garage Merch · Brand system
          </p>
          <h1 className="font-display text-6xl sm:text-8xl font-black tracking-tight leading-[0.95]">
            For the brand.
            <br />
            <span className="text-brand-orange">For the street.</span>
          </h1>
          <p className="font-body text-lg text-muted-foreground max-w-2xl pt-4">
            Мерч и сувенирная продукция с нанесением логотипа. Производство в
            Молдове, доставка по стране и в Европу.
          </p>
          <div className="flex gap-3 pt-4">
            <button className="font-display font-bold uppercase tracking-wider px-6 py-3 bg-accent text-accent-foreground rounded-md hover:brightness-95 transition">
              Каталог
            </button>
            <button className="font-display font-bold uppercase tracking-wider px-6 py-3 border-2 border-foreground text-foreground rounded-md hover:bg-foreground hover:text-background transition">
              Контакты
            </button>
          </div>
        </header>

        <section className="space-y-6 border-t border-border pt-10">
          <h2 className="font-display text-2xl font-medium uppercase tracking-wider">
            Palette
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            <Swatch name="Yellow" hex="#FAB500" className="bg-brand-yellow text-ink" />
            <Swatch name="Orange" hex="#DD4622" className="bg-brand-orange text-white" />
            <Swatch name="Ink" hex="#271D14" className="bg-ink text-paper" />
            <Swatch name="Jet" hex="#070300" className="bg-jet text-paper" />
            <Swatch name="Paper" hex="#E9E9EA" className="bg-paper text-ink" />
            <Swatch name="White" hex="#FFFFFF" className="bg-white text-ink border border-border" />
          </div>
        </section>

        <section className="space-y-6 border-t border-border pt-10">
          <h2 className="font-display text-2xl font-medium uppercase tracking-wider">
            Typography
          </h2>
          <div className="space-y-2 font-display">
            <p className="text-4xl font-thin">Thin — форма легче воздуха</p>
            <p className="text-4xl font-normal">Regular — базовое начертание</p>
            <p className="text-4xl font-bold">Bold — сильные утверждения</p>
            <p className="text-4xl font-black text-brand-orange">Black — максимум плотности</p>
          </div>
          <p className="font-body text-base leading-relaxed text-muted-foreground max-w-2xl pt-4">
            Montserrat · The quick brown fox jumps over the lazy dog · 0123456789 ·
            АБВГДЕЁЖЗИЙКЛМНОПРСТУФХЦЧШЩЪЫЬЭЮЯ
          </p>
        </section>
      </div>
    </main>
  );
}

function Swatch({
  name,
  hex,
  className,
}: {
  name: string;
  hex: string;
  className: string;
}) {
  return (
    <div className={`${className} aspect-square rounded-md p-3 flex flex-col justify-between font-display`}>
      <span className="font-bold uppercase tracking-wider text-sm">{name}</span>
      <span className="font-mono text-xs opacity-70">{hex}</span>
    </div>
  );
}
