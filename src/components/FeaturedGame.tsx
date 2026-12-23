const facts = [
  {
    label: 'Engine',
    value: 'Whimsical 3D action-platformer built in Unreal Engine 5.',
  },
  {
    label: 'World',
    value: 'A storybook landscape where ground, trees, bridges, and structures are interlocking jigsaw pieces.',
  },
  {
    label: 'Journey',
    value: 'Play as Pip across 6 distinct worlds, 42 handcrafted levels, and an explorable hub.',
  },
  {
    label: 'Play',
    value: 'Jump, flutter, spin attacks, and environmental jigsaw puzzles, with drop-in 2-player co-op.',
  },
]

export function FeaturedGame() {
  return (
    <section id="games" className="px-5 py-24 md:px-8 md:py-32">
      <div className="mx-auto max-w-6xl">
        <div className="reveal max-w-3xl">
          <p className="kicker">Upcoming title</p>
          <h2 className="display mt-4 text-4xl text-ivory md:text-6xl">Pip: The Lost Pieces</h2>
          <p className="mt-6 max-w-2xl text-base leading-7 text-mist md:text-lg">
            A tactile 3D platformer set in a world assembled from puzzle pieces. Currently in
            development for console and PC.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          <figure className="reveal">
            <div className="shot-frame">
              <img
                src="/media/pip-hub.jpg"
                alt="Pip running along moonlit emerald jigsaw tiles on the Lantern Path, with an owl and a glowing mushroom treehouse."
                width={1600}
                height={900}
              />
            </div>
            <figcaption className="mt-3 text-[0.68rem] tracking-[0.16em] text-champagne uppercase">
              Lantern Path — In-development gameplay
            </figcaption>
          </figure>
          <figure className="reveal">
            <div className="shot-frame">
              <img
                src="/media/pip-world.jpg"
                alt="Pip among twilight floating islands with glowing light arches and a bounce mushroom in the Falling Isles."
                width={1600}
                height={900}
              />
            </div>
            <figcaption className="mt-3 text-[0.68rem] tracking-[0.16em] text-champagne uppercase">
              Falling Isles — In-development gameplay
            </figcaption>
          </figure>
        </div>

        <div className="mt-12 grid gap-4 md:grid-cols-2">
          {facts.map((fact) => (
            <article key={fact.label} className="pillar reveal rounded-3xl p-6 md:p-7">
              <p className="kicker">{fact.label}</p>
              <p className="mt-3 text-base leading-7 text-ivory/90">{fact.value}</p>
            </article>
          ))}
        </div>

        <p className="reveal mt-8 text-sm leading-6 text-mist">
          Each world holds 6 stages and a boss. The screenshots above are in-development footage
          from the current build.
        </p>
      </div>
    </section>
  )
}
