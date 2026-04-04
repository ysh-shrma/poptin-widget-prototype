import { useApp } from '../App.jsx'
import { Toggle } from '../components/ui.jsx'

const TYPES_WOO = [
  { id: 'announcement', icon: '📢', title: 'Announcement', desc: 'Static message, email capture, or CTA. No WooCommerce required.' },
  { id: 'new-coupon',   icon: '🎟️', title: 'Create a new discount code', desc: 'Generate a % off or $ off coupon automatically via WooCommerce.', badge: '★ Most popular', badgeClass: 'badge-pop' },
  { id: 'existing',     icon: '🏷️', title: 'Use a pre-existing coupon', desc: "Display a WooCommerce coupon you've already created." },
  { id: 'unique',       icon: '🔑', title: 'Unique coupon per visitor', desc: 'Generate a fresh, unique code for every new visitor.' },
]

export default function Step2Type() {
  const { state, update } = useApp()
  const { popupType, wooEnabled } = state

  return (
    <div className="step-content">
      <h2 className="step-heading">What will your popup show?</h2>
      <p className="step-sub">Choose the type of content visitors see when they open the widget.</p>

      {/* Demo toggle */}
      <div className="woo-demo-row">
        <span>🔧 Demo —</span>
        <Toggle checked={wooEnabled} onChange={v => update({ wooEnabled: v })} label="WooCommerce installed" />
      </div>

      {!wooEnabled ? (
        <>
          <div className="ptcards">
            <TypeCard
              id="announcement" icon="📢"
              title="Announcement — show a message or offer"
              desc="Great for sales, launches, announcements, or email collection. No ecommerce plugin required."
              selected={true}
              badge="✓ Selected" badgeClass="badge-sel"
              onClick={() => {}}
            />
          </div>
          <div className="woo-upsell">
            <span style={{ fontSize: 20 }}>🛍️</span>
            <div>
              <div className="woo-up-title">Unlock dynamic coupon options</div>
              <p className="woo-up-desc">Create discount codes, show personalised offers, or generate unique coupons per visitor.</p>
              <div className="woo-up-btns">
                <button className="btn-woo">Install WooCommerce — free</button>
                <button className="btn-woo-link">Learn more</button>
              </div>
            </div>
          </div>
        </>
      ) : (
        <div className="ptcards">
          {TYPES_WOO.map(t => (
            <TypeCard
              key={t.id} {...t}
              selected={popupType === t.id}
              onClick={() => update({ popupType: t.id })}
            />
          ))}
        </div>
      )}
    </div>
  )
}

function TypeCard({ icon, title, desc, selected, badge, badgeClass, onClick, disabled }) {
  return (
    <button
      className={`ptcard ${selected ? 'on' : ''} ${disabled ? 'dis' : ''}`}
      onClick={onClick}
      disabled={disabled}
      type="button"
    >
      <span className="ptcard-icon">{icon}</span>
      <div className="ptcard-info">
        <div className="ptcard-title">{title}</div>
        <div className="ptcard-desc">{desc}</div>
        {badge && <span className={`ptcard-badge ${badgeClass}`}>{badge}</span>}
      </div>
    </button>
  )
}
