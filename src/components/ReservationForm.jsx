import { useState } from 'react'
import { Chevron } from './Icons'

const TIMES = ['6:00 pm', '6:30 pm', '7:00 pm', '7:30 pm', '8:00 pm', '8:30 pm', '9:00 pm']
const PARTY = ['1 Person', '2 Person', '3 Person', '4 Person', '5 Person', '6+ Person']

function Field({ children, error }) {
  return (
    <div>
      <div className={`relative border bg-transparent transition ${error ? 'border-red-500' : 'border-forest/80'}`}>
        {children}
      </div>
      {error && <p className="mt-1 font-body text-xs text-red-600">{error}</p>}
    </div>
  )
}

const inputCls =
  'w-full bg-transparent px-5 py-4 font-body text-base text-ink placeholder-ink/70 outline-none'
const selectCls = inputCls + ' appearance-none pr-12 cursor-pointer'

export default function ReservationForm({ full = false }) {
  const [form, setForm] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    date: '',
    time: '6:00 pm',
    party: '2 Person',
  })
  const [errors, setErrors] = useState({})
  const [done, setDone] = useState(false)

  const set = (k) => (e) => {
    setForm((f) => ({ ...f, [k]: e.target.value }))
    setErrors((er) => ({ ...er, [k]: undefined }))
    setDone(false)
  }

  const validate = () => {
    const er = {}
    if (full) {
      if (!form.firstName.trim()) er.firstName = 'Required'
      if (!form.lastName.trim()) er.lastName = 'Required'
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) er.email = 'Enter a valid email'
      if (!/^[0-9+()\-\s]{6,}$/.test(form.phone.trim())) er.phone = 'Enter a valid phone'
    }
    if (!form.date) er.date = 'Pick a date'
    return er
  }

  const submit = (e) => {
    e.preventDefault()
    const er = validate()
    setErrors(er)
    if (Object.keys(er).length === 0) {
      setDone(true)
    }
  }

  const Caret = () => (
    <Chevron className="pointer-events-none absolute right-4 top-1/2 h-5 w-5 -translate-y-1/2 text-forest" />
  )

  return (
    <form onSubmit={submit} noValidate className="mx-auto w-full max-w-4xl">
      {full && (
        <>
          <div className="mb-4 grid gap-4 sm:grid-cols-2">
            <Field error={errors.firstName}>
              <input className={inputCls} placeholder="First Name" value={form.firstName} onChange={set('firstName')} />
            </Field>
            <Field error={errors.lastName}>
              <input className={inputCls} placeholder="Last Name" value={form.lastName} onChange={set('lastName')} />
            </Field>
          </div>
          <div className="mb-4">
            <Field error={errors.email}>
              <input className={inputCls} type="email" placeholder="Email" value={form.email} onChange={set('email')} />
            </Field>
          </div>
          <div className="mb-4">
            <Field error={errors.phone}>
              <input className={inputCls} placeholder="Phone" value={form.phone} onChange={set('phone')} />
            </Field>
          </div>
        </>
      )}

      {/* Contact (full) design: Date + Time on one row, Party full width below.
          Home/Menu (compact): all three on a single row. */}
      <div className={`grid gap-4 ${full ? 'sm:grid-cols-2' : 'sm:grid-cols-3'}`}>
        <Field error={errors.date}>
          <input className={inputCls} type="date" value={form.date} onChange={set('date')} aria-label="Date" />
        </Field>
        <Field>
          <select className={selectCls} value={form.time} onChange={set('time')} aria-label="Time">
            {TIMES.map((t) => (
              <option key={t}>{t}</option>
            ))}
          </select>
          <Caret />
        </Field>
        {!full && (
          <Field>
            <select className={selectCls} value={form.party} onChange={set('party')} aria-label="Party size">
              {PARTY.map((p) => (
                <option key={p}>{p}</option>
              ))}
            </select>
            <Caret />
          </Field>
        )}
      </div>

      {full && (
        <div className="mt-4">
          <Field>
            <select className={selectCls} value={form.party} onChange={set('party')} aria-label="Party size">
              {PARTY.map((p) => (
                <option key={p}>{p}</option>
              ))}
            </select>
            <Caret />
          </Field>
        </div>
      )}

      <div className="mt-10 flex flex-col items-center gap-4">
        <button
          type="submit"
          className={`px-14 py-4 font-display text-lg text-white transition-all duration-300 ${
            full ? 'bg-olive hover:bg-forest' : 'bg-forest hover:bg-olive'
          }`}
        >
          Book Now
        </button>
        {done && (
          <p className="font-body text-sm text-olive">
            Thank you — your table for {form.party.toLowerCase()} on {form.date} at {form.time} is requested!
          </p>
        )}
      </div>
    </form>
  )
}
