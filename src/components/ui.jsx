// Reusable UI primitives

export function Divider({ label }) {
  return (
    <div className="divider">
      <div className="div-line" />
      <span className="div-label">{label}</span>
      <div className="div-line" />
    </div>
  )
}

export function Toggle({ checked, onChange, label }) {
  return (
    <label className="tog-wrap">
      <div className="tog">
        <input type="checkbox" checked={checked} onChange={e => onChange(e.target.checked)} />
        <div className="tog-track" />
      </div>
      {label && <span className="tog-label">{label}</span>}
    </label>
  )
}

export function RadioPill({ label, selected, onClick }) {
  return (
    <button className={`rpill ${selected ? 'on' : ''}`} onClick={onClick} type="button">
      <div className="rdot" />
      {label}
    </button>
  )
}

export function Checkbox({ label, checked, onChange }) {
  return (
    <label className={`cboption ${checked ? 'on' : ''}`} onClick={() => onChange(!checked)}>
      <div className="cbbox" />
      {label}
    </label>
  )
}

export function FormGroup({ label, hint, children }) {
  return (
    <div className="frow">
      <label className="flabel">
        {label}
        {hint && <span className="flabel-hint"> {hint}</span>}
      </label>
      {children}
    </div>
  )
}

export function Expandable({ title, hint, children }) {
  const [open, setOpen] = useState(false)
  return (
    <div className={`expnd ${open ? 'open' : ''}`}>
      <div className="expnd-trg" onClick={() => setOpen(o => !o)}>
        <div className="expnd-lbl">
          ▸ {title}
          {hint && <span className="expnd-hint">{hint}</span>}
        </div>
        <span className="expnd-chev">▾</span>
      </div>
      {open && <div className="expnd-body">{children}</div>}
    </div>
  )
}

// Need useState for Expandable
import { useState } from 'react'
