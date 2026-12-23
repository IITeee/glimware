export function Footer() {
  return (
    <footer className="border-t border-white/5 px-5 py-12 md:px-8">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-8 md:flex-row md:items-center">
        <a href="#top" className="inline-flex items-center gap-3" aria-label="Glimware home">
          <img src="/media/emblem.png" alt="" width={40} height={44} className="h-10 w-auto" />
          <img src="/media/wordmark.png" alt="Glimware" width={140} height={18} className="h-3.5 w-auto" />
        </a>
        <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-mist">
          <button
            type="button"
            className="hover:text-champagne"
            onClick={() => {
              sessionStorage.removeItem('glimware-intro-seen')
              window.location.reload()
            }}
          >
            Watch the mark
          </button>
          <a href="https://glimware.com" className="hover:text-champagne">
            glimware.com
          </a>
          <a href="https://github.com/IITeee" target="_blank" rel="noreferrer" className="hover:text-champagne">
            GitHub
          </a>
          <a href="https://spliceee.itch.io" target="_blank" rel="noreferrer" className="hover:text-champagne">
            itch.io
          </a>
        </div>
      </div>
      <p className="mx-auto mt-8 max-w-6xl text-sm text-mist/80">
        © {new Date().getFullYear()} Glimware. Independent studio based in Sweden.
      </p>
    </footer>
  )
}
