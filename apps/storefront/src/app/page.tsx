export default function Home() {
  return (
    <main className="min-h-screen bg-neutral-950 text-neutral-100 px-6 py-16 sm:px-12 sm:py-24">
      <div className="mx-auto max-w-4xl space-y-12">
        <header className="space-y-4">
          <p className="font-body text-xs uppercase tracking-[0.2em] text-neutral-500">
            Art Garage Merch · Typography check
          </p>
          <h1 className="font-display text-6xl sm:text-8xl font-black tracking-tight leading-[0.95]">
            For the brand.
            <br />
            For the street.
          </h1>
        </header>

        <section className="space-y-6 border-t border-neutral-800 pt-10">
          <h2 className="font-display text-2xl font-medium uppercase tracking-wider">
            Display — Aktiv Grotesk
          </h2>
          <div className="space-y-1 font-display">
            <p className="text-4xl font-thin">Thin 100 — Форма легче воздуха</p>
            <p className="text-4xl font-light">Light 300 — Лёгкость и ясность</p>
            <p className="text-4xl font-normal">Regular 400 — Базовое начертание</p>
            <p className="text-4xl font-medium">Medium 500 — Акценты и заголовки</p>
            <p className="text-4xl font-bold">Bold 700 — Сильные утверждения</p>
            <p className="text-4xl font-black">Black 900 — Максимальная плотность</p>
            <p className="text-4xl italic">Italic — наклонное начертание</p>
          </div>
        </section>

        <section className="space-y-6 border-t border-neutral-800 pt-10">
          <h2 className="font-display text-2xl font-medium uppercase tracking-wider">
            Body — Montserrat
          </h2>
          <p className="font-body text-lg leading-relaxed text-neutral-300 max-w-2xl">
            Мы делаем мерч, который хочется носить. Футболки из плотного хлопка,
            худи на флисе, кепки, кружки и стикеры — всё с нанесением вашего
            логотипа. Производство в Молдове, доставка по стране и в Европу.
          </p>
          <p className="font-body text-sm text-neutral-500 max-w-2xl">
            The quick brown fox jumps over the lazy dog · 0123456789 ·
            АБВГДЕЁЖЗИЙКЛМНОПРСТУФХЦЧШЩЪЫЬЭЮЯ
          </p>
        </section>
      </div>
    </main>
  );
}
