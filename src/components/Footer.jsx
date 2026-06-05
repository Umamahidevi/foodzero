import { useState } from 'react'
import { CONTACT } from '../data/site'
import { SOCIALS } from './Icons'

export default function Footer() {
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState(null) // null | 'error' | 'ok'

  const submit = (e) => {
    e.preventDefault()
    const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())
    setStatus(valid ? 'ok' : 'error')
    if (valid) setEmail('')
  }

  return (
    <footer className="bg-forest text-white">
      <div className="container-x py-16 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-[1.1fr_1fr_1.6fr]">
          {/* brand */}
          <div>
            <h2 className="t-brand font-display font-bold">
              Food
              <br />
              Zero.
            </h2>
          </div>

          {/* contact */}
          <div>
            <h3 className="mb-4 font-body text-base font-medium tracking-wide">Contact</h3>
            <div className="space-y-1 font-body text-sm text-white/80">
              <p>{CONTACT.phone}</p>
              <p>{CONTACT.email}</p>
            </div>
            <div className="mt-5 space-y-1 font-body text-sm text-white/80">
              <p>{CONTACT.addressLine1}</p>
              <p>{CONTACT.addressLine2}</p>
            </div>
          </div>

          {/* newsletter */}
          <div>
            <h3 className="mb-4 font-body text-base font-medium tracking-wide">Never Miss a Recipe</h3>
            <form onSubmit={submit} noValidate className="flex flex-col gap-4 sm:flex-row">
              <div className="flex-1">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value)
                    setStatus(null)
                  }}
                  placeholder="Email Address"
                  aria-label="Email Address"
                  className={`w-full border bg-transparent px-5 py-4 font-body text-sm text-white placeholder-white/60 outline-none transition focus:border-olive-400 ${
                    status === 'error' ? 'border-red-400' : 'border-white/70'
                  }`}
                />
              </div>
              <button type="submit" className="btn-olive shrink-0 !px-10 font-display !text-lg !normal-case !tracking-normal">
                Subscribe
              </button>
            </form>
            <p
              className={`mt-3 font-body text-xs ${
                status === 'error' ? 'text-red-300' : status === 'ok' ? 'text-olive-400' : 'text-white/70'
              }`}
            >
              {status === 'error'
                ? 'Please enter a valid email address.'
                : status === 'ok'
                ? "You're subscribed — watch your inbox!"
                : 'Join our subscribers and get best recipe delivered each week!'}
            </p>
          </div>
        </div>
      </div>

      <div className="container-x">
        <div className="border-t border-dotted border-white/40" />
        <div className="flex flex-col items-center justify-between gap-4 py-8 sm:flex-row">
          <p className="font-body text-sm text-white/75">© 2020 Zero Inc. All rights Reserved</p>
          <div className="flex gap-5">
            {SOCIALS.map(({ Icon, label, href }) => (
              <a key={label} href={href} aria-label={label} className="text-white/80 transition hover:text-olive-400">
                <Icon className="h-5 w-5" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
