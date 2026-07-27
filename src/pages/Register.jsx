import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const TRACKS = [
  'Open Track', 'Campus Life', 'Climate & Sustainability',
  'AI for Good', 'Hardware & IoT', 'First-Timers',
]

const FORMATS = ['On-campus', 'Remote']

const STEPS = ['Team', 'You', 'Review']

const initialForm = {
  teamName: '', teamSize: '1', track: TRACKS[0], format: FORMATS[0],
  fullName: '', email: '', university: '', year: 'First year', dietary: '',
  agree: false,
}

function validateStep(step, form) {
  const errors = {}
  if (step === 0) {
    if (!form.teamName.trim()) errors.teamName = 'Give your team a name — even a placeholder.'
    if (!form.track) errors.track = 'Pick a track.'
  }
  if (step === 1) {
    if (!form.fullName.trim()) errors.fullName = 'Enter your full name.'
    if (!form.email.trim()) {
      errors.email = 'Enter an email — this is how we send your badge.'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      errors.email = 'That email doesn\u2019t look valid.'
    }
    if (!form.university.trim()) errors.university = 'Enter your school (or "N/A" if not a student).'
  }
  if (step === 2) {
    if (!form.agree) errors.agree = 'You need to accept the code of conduct to register.'
  }
  return errors
}

export default function Register() {
  const [step, setStep] = useState(0)
  const [form, setForm] = useState(initialForm)
  const [errors, setErrors] = useState({})
  const [touched, setTouched] = useState({})
  const [submitted, setSubmitted] = useState(false)

  const update = (field, value) => {
    setForm((f) => ({ ...f, [field]: value }))
  }

  const blur = (field) => {
    setTouched((t) => ({ ...t, [field]: true }))
    setErrors(validateStep(step, { ...form }))
  }

  const goNext = () => {
    const stepErrors = validateStep(step, form)
    setErrors(stepErrors)
    setTouched((t) => ({
      ...t,
      ...Object.fromEntries(Object.keys(stepErrors).map((k) => [k, true])),
    }))
    if (Object.keys(stepErrors).length === 0) {
      setStep((s) => Math.min(s + 1, STEPS.length - 1))
    }
  }

  const goBack = () => setStep((s) => Math.max(s - 1, 0))

  const handleSubmit = (e) => {
    e.preventDefault()
    const stepErrors = validateStep(2, form)
    setErrors(stepErrors)
    if (Object.keys(stepErrors).length === 0) {
      setSubmitted(true)
    }
  }

  const err = (field) => (touched[field] && errors[field] ? errors[field] : null)

  if (submitted) {
    return (
      <section className="section confirm-section">
        <div className="container confirm-wrap">
          <motion.div
            className="card confirm-card corkboard-texture"
            initial={{ opacity: 0, y: 20, rotate: -2 }}
            animate={{ opacity: 1, y: 0, rotate: -1.5 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="sticky-note__pin" aria-hidden="true" />
            <p className="eyebrow">Pinned to the board</p>
            <h1>You're in, {form.fullName.split(' ')[0] || 'hacker'}.</h1>
            <p>
              Team <strong>{form.teamName}</strong> is registered for the{' '}
              <strong>{form.track}</strong> track, {form.format.toLowerCase()}.
              A confirmation is on its way to <strong>{form.email}</strong>.
            </p>
            <p className="confirm-sub">
              Next: join the Discord, find teammates if you need them, and start
              sketching ideas — the board is waiting.
            </p>
            <button
              className="btn btn-ghost"
              onClick={() => { setSubmitted(false); setStep(0); setForm(initialForm); setTouched({}); setErrors({}) }}
            >
              Register another team
            </button>
          </motion.div>
        </div>
      </section>
    )
  }

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <p className="eyebrow">Takes about 4 minutes</p>
          <h1>Pin your team to the board.</h1>
          <p className="page-hero__sub">Three quick steps. You can edit anything before you submit.</p>
        </div>
      </section>

      <section className="section register-section">
        <div className="container register-wrap">
          <ol className="progress-steps" aria-label="Registration progress">
            {STEPS.map((s, i) => (
              <li key={s} className={i === step ? 'is-active' : i < step ? 'is-done' : ''}>
                <span className="progress-steps__dot mono">{i < step ? '✓' : i + 1}</span>
                <span>{s}</span>
              </li>
            ))}
          </ol>

          <form className="card register-form corkboard-texture" onSubmit={handleSubmit} noValidate>
            <AnimatePresence mode="wait">
              {step === 0 && (
                <motion.fieldset
                  key="step0"
                  initial={{ opacity: 0, x: 16 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -16 }}
                  transition={{ duration: 0.25 }}
                >
                  <legend>Team details</legend>

                  <label htmlFor="teamName">Team name</label>
                  <input
                    id="teamName" type="text" value={form.teamName}
                    onChange={(e) => update('teamName', e.target.value)}
                    onBlur={() => blur('teamName')}
                    aria-invalid={!!err('teamName')}
                    aria-describedby={err('teamName') ? 'teamName-err' : undefined}
                    placeholder="e.g. Null Pointer Exceptions"
                  />
                  {err('teamName') && <span className="field-error" id="teamName-err">{err('teamName')}</span>}

                  <label htmlFor="teamSize">Team size</label>
                  <select id="teamSize" value={form.teamSize} onChange={(e) => update('teamSize', e.target.value)}>
                    {[1, 2, 3, 4].map((n) => <option value={n} key={n}>{n} {n === 1 ? 'person (solo)' : 'people'}</option>)}
                  </select>

                  <label htmlFor="track">Track</label>
                  <select
                    id="track" value={form.track}
                    onChange={(e) => update('track', e.target.value)}
                    onBlur={() => blur('track')}
                  >
                    {TRACKS.map((t) => <option key={t} value={t}>{t}</option>)}
                  </select>

                  <fieldset className="format-toggle">
                    <legend className="sr-only">Format</legend>
                    {FORMATS.map((f) => (
                      <label key={f} className={`format-toggle__opt ${form.format === f ? 'is-active' : ''}`}>
                        <input
                          type="radio" name="format" value={f}
                          checked={form.format === f}
                          onChange={() => update('format', f)}
                        />
                        {f}
                      </label>
                    ))}
                  </fieldset>
                </motion.fieldset>
              )}

              {step === 1 && (
                <motion.fieldset
                  key="step1"
                  initial={{ opacity: 0, x: 16 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -16 }}
                  transition={{ duration: 0.25 }}
                >
                  <legend>Your details</legend>

                  <label htmlFor="fullName">Full name</label>
                  <input
                    id="fullName" type="text" value={form.fullName}
                    onChange={(e) => update('fullName', e.target.value)}
                    onBlur={() => blur('fullName')}
                    aria-invalid={!!err('fullName')}
                    aria-describedby={err('fullName') ? 'fullName-err' : undefined}
                  />
                  {err('fullName') && <span className="field-error" id="fullName-err">{err('fullName')}</span>}

                  <label htmlFor="email">Email</label>
                  <input
                    id="email" type="email" value={form.email}
                    onChange={(e) => update('email', e.target.value)}
                    onBlur={() => blur('email')}
                    aria-invalid={!!err('email')}
                    aria-describedby={err('email') ? 'email-err' : undefined}
                    placeholder="you@school.edu"
                  />
                  {err('email') && <span className="field-error" id="email-err">{err('email')}</span>}

                  <label htmlFor="university">University / school</label>
                  <input
                    id="university" type="text" value={form.university}
                    onChange={(e) => update('university', e.target.value)}
                    onBlur={() => blur('university')}
                    aria-invalid={!!err('university')}
                    aria-describedby={err('university') ? 'university-err' : undefined}
                  />
                  {err('university') && <span className="field-error" id="university-err">{err('university')}</span>}

                  <label htmlFor="year">Year</label>
                  <select id="year" value={form.year} onChange={(e) => update('year', e.target.value)}>
                    {['First year', 'Second year', 'Third year', 'Fourth year+', 'Graduate', 'Not a student'].map((y) => (
                      <option key={y} value={y}>{y}</option>
                    ))}
                  </select>

                  <label htmlFor="dietary">Dietary restrictions <span className="optional-tag">optional</span></label>
                  <input
                    id="dietary" type="text" value={form.dietary}
                    onChange={(e) => update('dietary', e.target.value)}
                    placeholder="Vegetarian, gluten-free, none..."
                  />
                </motion.fieldset>
              )}

              {step === 2 && (
                <motion.fieldset
                  key="step2"
                  initial={{ opacity: 0, x: 16 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -16 }}
                  transition={{ duration: 0.25 }}
                >
                  <legend>Review & confirm</legend>

                  <dl className="review-list">
                    <div><dt>Team</dt><dd>{form.teamName || '—'} · {form.teamSize} {form.teamSize === '1' ? 'person' : 'people'}</dd></div>
                    <div><dt>Track</dt><dd>{form.track} · {form.format}</dd></div>
                    <div><dt>Name</dt><dd>{form.fullName || '—'}</dd></div>
                    <div><dt>Email</dt><dd>{form.email || '—'}</dd></div>
                    <div><dt>School</dt><dd>{form.university || '—'} · {form.year}</dd></div>
                    {form.dietary && <div><dt>Dietary</dt><dd>{form.dietary}</dd></div>}
                  </dl>

                  <label className="agree-row">
                    <input
                      type="checkbox" checked={form.agree}
                      onChange={(e) => update('agree', e.target.checked)}
                      onBlur={() => blur('agree')}
                      aria-invalid={!!err('agree')}
                      aria-describedby={err('agree') ? 'agree-err' : undefined}
                    />
                    I agree to the code of conduct and understand hacking starts Saturday at 11:00 sharp.
                  </label>
                  {err('agree') && <span className="field-error" id="agree-err">{err('agree')}</span>}
                </motion.fieldset>
              )}
            </AnimatePresence>

            <div className="register-form__actions">
              {step > 0 && <button type="button" className="btn btn-ghost" onClick={goBack}>Back</button>}
              <div style={{ flex: 1 }} />
              {step < STEPS.length - 1 && (
                <button type="button" className="btn btn-primary" onClick={goNext}>Continue →</button>
              )}
              {step === STEPS.length - 1 && (
                <button type="submit" className="btn btn-primary">Pin my team to the board</button>
              )}
            </div>
          </form>
        </div>
      </section>
    </>
  )
}
