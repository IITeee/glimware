export function Hero() {
  return (
    <section id="top" className="relative flex min-h-[100svh] items-center px-5 pb-16 pt-28 md:px-8">
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute left-1/2 top-[18%] h-[28rem] w-[28rem] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgb(255_138_31_/_0.18),transparent_68%)] blur-2xl" />
      </div>
      <div className="relative mx-auto flex w-full max-w-5xl flex-col items-center text-center">
        <p className="kicker reveal">Independent studio · Sweden</p>
        <img
          src="/media/logo-lockup.png"
          alt="Glimware"
          width={686}
          height={420}
          className="logo-glow reveal mt-8 w-[min(78vw,28rem)]"
        />
        <h1 className="display reveal mt-8 max-w-4xl text-[2.4rem] text-ivory sm:text-5xl md:text-6xl">
          Handcrafted platformers and story-driven RPGs for console.
        </h1>
        <p className="reveal mt-6 max-w-2xl text-base leading-7 text-mist md:text-lg">
          Glimware builds games for the living room: worlds with a clear identity, movement that
          answers the controller, and stories meant to be played together on a sofa.
        </p>
        <div className="reveal mt-10 flex w-full flex-col items-stretch justify-center gap-3 sm:w-auto sm:flex-row">
          <a className="btn btn-primary" href="#games">
            Explore Pip: The Lost Pieces
          </a>
          <a className="btn btn-ghost" href="#studio">
            About the Studio
          </a>
        </div>
      </div>
    </section>
  )
}
