export function Studio() {
  return (
    <section id="studio" className="px-5 py-24 md:px-8 md:py-32">
      <div className="mx-auto max-w-6xl">
        <div className="reveal max-w-3xl">
          <p className="kicker">Studio</p>
          <h2 className="display mt-4 text-4xl text-ivory md:text-6xl">Platformers and RPGs, made for console.</h2>
          <p className="mt-6 max-w-2xl text-base leading-7 text-mist md:text-lg">
            Glimware specializes in two crafts that share the same demand: a game should feel
            immediate in the hands and stay with you after the screen goes dark.
          </p>
        </div>

        <div className="mt-12 grid gap-5 lg:grid-cols-2">
          <article className="pillar reveal rounded-[2rem] p-8 md:p-10">
            <p className="kicker">Platformers</p>
            <h3 className="display mt-4 text-3xl text-ivory md:text-4xl">Tight feel. Tactile worlds.</h3>
            <p className="mt-5 text-base leading-7 text-mist">
              Tight controller feel, tactile worlds, expressive movement, and playful level design
              built for the living room.
            </p>
          </article>
          <article className="pillar reveal rounded-[2rem] p-8 md:p-10">
            <p className="kicker">RPGs</p>
            <h3 className="display mt-4 text-3xl text-ivory md:text-4xl">Atmosphere. Consequence.</h3>
            <p className="mt-5 text-base leading-7 text-mist">
              Atmospheric worlds, memorable characters, and meaningful progression designed for
              console play.
            </p>
          </article>
        </div>
      </div>
    </section>
  )
}
