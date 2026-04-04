import { useState } from 'react'
import { useApp } from '../App.jsx'
import { ICONS } from '../data.js'
import { FormGroup, RadioPill, Expandable } from '../components/ui.jsx'

export default function Step1Tab() {
  const { state, update } = useApp()
  const { widgetName, ctaText, icon, position, goal } = state

  return (
    <div className="step-content">
      <h2 className="step-heading">Widget Tab Design</h2>
      <p className="step-sub">This is the tab that lives on your site. Visitors click it to open your popup.</p>

      <FormGroup label="Widget Name">
        <input
          className="finput"
          value={widgetName}
          onChange={e => update({ widgetName: e.target.value })}
          placeholder="My Widget #1"
        />
      </FormGroup>

      <FormGroup label="Icon">
        <div className="icon-grid">
          {ICONS.map((ic, i) => (
            <button
              key={i}
              className={`icon-opt ${icon === i ? 'on' : ''}`}
              onClick={() => update({ icon: i })}
              type="button"
            >
              {ic}
            </button>
          ))}
          <button className="icon-opt icon-opt-add" type="button">＋</button>
        </div>
      </FormGroup>

      <FormGroup label="Position">
        <div className="rgroup">
          {['left', 'right', 'custom'].map(p => (
            <RadioPill key={p} label={p.charAt(0).toUpperCase() + p.slice(1)} selected={position === p} onClick={() => update({ position: p })} />
          ))}
        </div>
      </FormGroup>

      <FormGroup label="Call to Action Text">
        <input
          className="finput"
          value={ctaText}
          onChange={e => update({ ctaText: e.target.value })}
        />
        {goal && <div className="prefill-hint">✦ Pre-filled from your goal</div>}
      </FormGroup>

      <Expandable title="Customize Appearance" hint="colors, shape, icon size">
        <FormGroup label="Icon Background Color">
          <input type="color" defaultValue="#2563EB" className="color-input" />
        </FormGroup>
        <FormGroup label="Icon Shape">
          <div className="rgroup">
            {['Circle', 'Square', 'Rounded'].map(s => (
              <RadioPill key={s} label={s} selected={s === 'Circle'} onClick={() => {}} />
            ))}
          </div>
        </FormGroup>
        <FormGroup label="Icon Background Size (px)">
          <input className="finput" type="number" defaultValue={50} style={{ width: 90 }} />
        </FormGroup>
      </Expandable>

      <Expandable title="Advanced Behavior" hint="CTA visibility, font, animation">
        <FormGroup label="Show CTA">
          <div className="rgroup">
            <RadioPill label="Always" selected onClick={() => {}} />
            <RadioPill label="Until 1st click/hover" selected={false} onClick={() => {}} />
          </div>
        </FormGroup>
        <FormGroup label="Show Icon">
          <div className="rgroup">
            <RadioPill label="Always" selected onClick={() => {}} />
            <RadioPill label="Hide after conversion" selected={false} onClick={() => {}} />
          </div>
        </FormGroup>
        <FormGroup label="Font Family">
          <select className="finput" style={{ width: 200 }}>
            <option>Poppins</option><option>Inter</option><option>Plus Jakarta Sans</option>
          </select>
        </FormGroup>
        <FormGroup label="Attention Effect">
          <select className="finput" style={{ width: 200 }}>
            <option>None</option><option>Bounce</option><option>Pulse</option><option>Shake</option>
          </select>
        </FormGroup>
        <FormGroup label="Pending Messages">
          <label className="tog-wrap">
            <div className="tog">
              <input type="checkbox" />
              <div className="tog-track" />
            </div>
            <span className="tog-label">Show unread count badge</span>
          </label>
        </FormGroup>
      </Expandable>
    </div>
  )
}
