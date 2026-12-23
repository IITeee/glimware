import { useState, type FormEvent } from 'react'

type FormState = {
  name: string
  email: string
  interest: string
  note: string
}

const initial: FormState = {
  name: '',
  email: '',
  interest: 'press',
  note: '',
}

function isEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)
}

export function Contact() {
  const [form, setForm] = useState<FormState>(initial)
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({})
  const [copied, setCopied] = useState(false)

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const next: Partial<Record<keyof FormState, string>> = {}
    if (form.name.trim().length < 2) next.name = 'Please enter your name.'
    if (!isEmail(form.email.trim())) next.email = 'Please enter a valid email.'
    if (form.note.trim().length < 8) next.note = 'Please add a short note.'
    setErrors(next)
    setCopied(false)
    if (Object.keys(next).length > 0) return

    const message = [
      `Name: ${form.name.trim()}`,
      `Email: ${form.email.trim()}`,
      `Interest: ${form.interest}`,
      '',
      form.note.trim(),
    ].join('\n')

    try {
      await navigator.clipboard.writeText(message)
      setCopied(true)
    } catch {
      setCopied(false)
    }
  }

  return (
    <section id="contact" className="px-5 py-24 md:px-8 md:py-32">
      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="reveal">
          <p className="kicker">Contact</p>
          <h2 className="display mt-4 text-4xl text-ivory md:text-5xl">Follow the work.</h2>
          <p className="mt-6 max-w-md text-base leading-7 text-mist">
            Studio notes and project updates live on GitHub and itch.io. This page does not send
            mail or store submissions.
          </p>
          <div className="mt-8 flex flex-col gap-3 text-base">
            <a className="text-champagne hover:text-copper" href="https://glimware.com">
              glimware.com
            </a>
            <a
              className="text-ivory hover:text-champagne"
              href="https://github.com/IITeee"
              target="_blank"
              rel="noreferrer"
            >
              GitHub · IITeee
            </a>
            <a
              className="text-ivory hover:text-champagne"
              href="https://spliceee.itch.io"
              target="_blank"
              rel="noreferrer"
            >
              itch.io · Spliceee
            </a>
          </div>
        </div>

        <form className="pillar reveal rounded-[2rem] p-6 md:p-8" onSubmit={onSubmit} noValidate>
          <p className="kicker">Press & updates</p>
          <h3 className="mt-3 text-2xl text-ivory">Leave a note for the studio</h3>
          <p className="mt-3 text-sm leading-6 text-mist">
            The form checks your details in the browser, then copies a note you can send through
            GitHub or itch.io. Nothing is transmitted from this page.
          </p>

          <div className="mt-6 grid gap-4">
            <label className="grid gap-2 text-sm text-mist">
              Name
              <input
                className="field"
                name="name"
                autoComplete="name"
                value={form.name}
                onChange={(event) => setForm({ ...form, name: event.target.value })}
              />
              {errors.name ? <span className="text-copper">{errors.name}</span> : null}
            </label>
            <label className="grid gap-2 text-sm text-mist">
              Email
              <input
                className="field"
                name="email"
                type="email"
                autoComplete="email"
                value={form.email}
                onChange={(event) => setForm({ ...form, email: event.target.value })}
              />
              {errors.email ? <span className="text-copper">{errors.email}</span> : null}
            </label>
            <label className="grid gap-2 text-sm text-mist">
              Interest
              <select
                className="field"
                name="interest"
                value={form.interest}
                onChange={(event) => setForm({ ...form, interest: event.target.value })}
              >
                <option value="press">Press updates</option>
                <option value="player">Player notes</option>
                <option value="studio">Studio inquiry</option>
              </select>
            </label>
            <label className="grid gap-2 text-sm text-mist">
              Note
              <textarea
                className="field min-h-32 resize-y"
                name="note"
                value={form.note}
                onChange={(event) => setForm({ ...form, note: event.target.value })}
              />
              {errors.note ? <span className="text-copper">{errors.note}</span> : null}
            </label>
          </div>

          <button className="btn btn-primary mt-6 w-full sm:w-auto" type="submit">
            Validate and copy note
          </button>
          {copied ? (
            <p className="mt-4 text-sm text-champagne" role="status">
              Note copied. Send it through GitHub or itch.io — this page does not deliver messages.
            </p>
          ) : null}
        </form>
      </div>
    </section>
  )
}
