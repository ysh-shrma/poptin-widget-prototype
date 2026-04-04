import { useApp } from '../App.jsx'
import { Divider, Toggle, Expandable } from '../components/ui.jsx'

const LAYOUTS = [
  { id: 'slide',    label: 'Slide-in' },
  { id: 'lightbox', label: 'Lightbox' },
  { id: 'bar',      label: 'Floating Bar' },
]

const BG_ELEMENTS = [
  { id: 'confetti', icon: '🎊', label: 'Confetti' },
  { id: 'nature',   icon: '🌿', label: 'Nature' },
  { id: 'discount', icon: '💸', label: 'Discount' },
  { id: 'bell',     icon: '🔔', label: 'Bell' },
  { id: 'gifts',    icon: '🎁', label: 'Gifts' },
]

export default function Step3Design() {
  const { state, update } = useApp()
  const { emailFirst, layout, headline, description } = state

  return (
    <div className="step-content">
      <h2 className="step-heading">Popup Design</h2>
      <p className="step-sub">Design what visitors see when they open your widget.</p>

      {/* Elevated decision: email first vs show immediately */}
      <Divider label="What visitors see when they click" />
      <div className="vchoice-group">
        <VisitorChoice
          selected={!emailFirst}
          title="Show content right away"
          desc="Visitors see your message or offer immediately on opening."
          onClick={() => update({ emailFirst: false })}
        />
        <VisitorChoice
          selected={emailFirst}
          title="Collect email first, then show content"
          desc="Capture a lead before revealing the offer."
          trade="Higher lead value · slightly lower click rate"
          onClick={() => update({ emailFirst: true })}
        />
      </div>

      {/* Layout */}
      <Divider label="Layout" />
      <div className="layouts frow">
        {LAYOUTS.map(l => (
          <button
            key={l.id}
            className={`layout-opt ${layout === l.id ? 'on' : ''}`}
            onClick={() => update({ layout: l.id })}
            type="button"
          >
            <div className="layout-thumb">
              {l.id === 'slide'    && <div className="lt-slide" />}
              {l.id === 'lightbox' && <div className="lt-lightbox" />}
              {l.id === 'bar'      && <div className="lt-bar" />}
            </div>
            <div className="layout-name">{l.label}</div>
          </button>
        ))}
      </div>

      {/* Content */}
      <Divider label="Content" />

      <div className="frow">
        <label className="flabel">Headline</label>
        <div className="toolbar">
          {['B', 'I', 'U', 'A↑'].map(t => <button key={t} className="tb-btn" type="button">{t}</button>)}
        </div>
        <input className="finput" value={headline} onChange={e => update({ headline: e.target.value })} />
      </div>

      <div className="frow">
        <label className="flabel">Description</label>
        <textarea className="ftextarea" value={description} onChange={e => update({ description: e.target.value })} />
      </div>

      <div className="toggle-row">
        {['Display Button', 'Add an Image', 'Countdown Timer'].map(label => (
          <label key={label} className="toggle-item">
            <div className="tog"><input type="checkbox" /><div className="tog-track" /></div>
            <span>{label}</span>
          </label>
        ))}
      </div>

      <div className="frow">
        <label className="flabel">Background Color</label>
        <input type="color" defaultValue="#ffffff" className="color-input" />
      </div>

      <div className="frow">
        <label className="flabel">Background Elements <span className="flabel-hint">(decorative)</span></label>
        <BgElements />
      </div>

      <Expandable title="Advanced Settings" hint="error msg, custom CSS, auto-close timer">
        <div className="frow">
          <label className="flabel">After Copy Message</label>
          <input className="finput" defaultValue="Coupon is copied to clipboard" />
        </div>
        <div className="frow">
          <label className="flabel">Error Message</label>
          <textarea className="ftextarea" defaultValue="You have already used this email address, please try another email address" />
        </div>
        <div className="frow">
          <label className="flabel">Custom CSS</label>
          <textarea className="ftextarea monospace" defaultValue="#tab-box-front-0 .tab-box-content{border-style: dotted;}" />
        </div>
        <div className="frow">
          <label className="flabel">Auto-close after conversion</label>
          <label className="tog-wrap">
            <div className="tog"><input type="checkbox" defaultChecked /><div className="tog-track" /></div>
            <span className="tog-label">Close after <input type="number" defaultValue={2} style={{ width: 44, padding: '2px 6px', border: '1px solid var(--border)', borderRadius: 4, margin: '0 4px', fontFamily: 'inherit', fontSize: 12, textAlign: 'center' }} /> seconds</span>
          </label>
        </div>
      </Expandable>
    </div>
  )
}

function VisitorChoice({ selected, title, desc, trade, onClick }) {
  return (
    <div className={`vchoice ${selected ? 'on' : ''}`} onClick={onClick}>
      <div className="vc-radio">{selected && <div className="vc-radio-dot" />}</div>
      <div>
        <div className="vc-title">{title}</div>
        <div className="vc-desc">{desc}</div>
        {trade && <div className="vc-trade">{trade}</div>}
      </div>
    </div>
  )
}

function BgElements() {
  const [selected, setSelected] = useState(new Set())
  const toggle = (id) => setSelected(prev => { const next = new Set(prev); next.has(id) ? next.delete(id) : next.add(id); return next })
  const ELEMS = [
    { id: 'confetti', icon: '🎊', label: 'Confetti' },
    { id: 'nature',   icon: '🌿', label: 'Nature' },
    { id: 'discount', icon: '💸', label: 'Discount' },
    { id: 'bell',     icon: '🔔', label: 'Bell' },
    { id: 'gifts',    icon: '🎁', label: 'Gifts' },
  ]
  return (
    <div className="bgelems">
      {ELEMS.map(e => (
        <button key={e.id} className={`bgelem ${selected.has(e.id) ? 'on' : ''}`} onClick={() => toggle(e.id)} type="button">
          <span className="bgelem-icon">{e.icon}</span>
          <span>{e.label}</span>
        </button>
      ))}
    </div>
  )
}

import { useState } from 'react'
