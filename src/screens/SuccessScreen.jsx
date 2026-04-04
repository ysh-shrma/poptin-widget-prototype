import { useApp } from '../App.jsx'
import { ICONS } from '../data.js'
import Logo from '../components/Logo.jsx'

export default function SuccessScreen() {
  const { state, goToGoal } = useApp()
  const { headline, description, ctaText, icon, trigger, delay } = state

  const triggerLabel = trigger === 'delay' ? `${delay}s delay` : trigger === 'exit' ? 'Exit intent' : 'Page scroll'

  return (
    <div className="success-screen">
      <header className="success-header">
        <Logo />
      </header>

      <main className="success-body">
        <div className="success-hero">
          <div className="success-check">✓</div>
          <h1 className="success-title">Your widget is live!</h1>
          <p className="success-subtitle">It's now active on your WordPress site.</p>
        </div>

        {/* Preview area */}
        <div className="suc-prev-wrap">
          <div className="suc-browser-chrome">
            <div className="dots"><span className="dot dr" /><span className="dot dy" /><span className="dot dg" /></div>
            <div className="suc-url">yoursite.com</div>
          </div>
          <div className="suc-prev-body">
            <div className="page-sim">
              <div className="pl w" />
              <div className="pl img" />
              <div className="pl m" />
              <div className="pl w" />
            </div>
            {/* Popup overlay */}
            <div className="suc-popup-wrap">
              <div className="suc-popup">
                <span className="suc-popup-x">✕</span>
                <div className="suc-popup-title">{headline}</div>
                <div className="suc-popup-desc">{description}</div>
                <div className="suc-popup-btn">Shop Now</div>
              </div>
            </div>
            {/* Widget tab */}
            <div className="suc-tab">
              <div className="suc-tab-icon">{ICONS[icon]}</div>
              <div className="suc-tab-cta">{ctaText}</div>
            </div>
          </div>
          <div className="suc-config-strip">
            <div className="cfg-item"><span className="cfg-dot" /><b>{triggerLabel}</b>&nbsp;<span className="cfg-label">Trigger</span></div>
            <div className="cfg-item"><span className="cfg-dot" /><b>Desktop + Mobile</b>&nbsp;<span className="cfg-label">Devices</span></div>
            <div className="cfg-item"><span className="cfg-dot" /><b>All pages</b>&nbsp;<span className="cfg-label">Pages</span></div>
          </div>
        </div>

        {/* Action cards */}
        <div className="suc-actions">
          <div className="sac">
            <div className="sac-icon">🔗</div>
            <div className="sac-title">Preview on your live site</div>
            <div className="sac-desc">See your widget in context on your actual site.</div>
          </div>
          <div className="sac">
            <div className="sac-icon">📊</div>
            <div className="sac-title">View in dashboard</div>
            <div className="sac-desc">Check analytics, edit settings, manage all widgets.</div>
          </div>
          <div className="sac" onClick={goToGoal} style={{ cursor: 'pointer' }}>
            <div className="sac-icon">＋</div>
            <div className="sac-title">Create a second widget</div>
            <div className="sac-desc">Start over to build a different widget or goal.</div>
          </div>
        </div>

        {/* A/B nudge */}
        <div className="ab-nudge">
          <div className="ab-title">Want to test two versions of this widget?</div>
          <p className="ab-desc">
            A/B testing lets Poptin split your traffic automatically and show you which version —
            headline, trigger timing, or layout — converts better. Takes about 30 seconds to set up.
          </p>
          <div className="ab-actions">
            <button className="btn-ab">Create A/B test →</button>
            <button className="btn-ab-skip">Skip for now</button>
          </div>
        </div>

        <div className="suc-tip">
          <span>💡</span>
          <span>Most widgets take 24–48 hours to collect meaningful data. Come back tomorrow to see your first impressions and click-through rate.</span>
        </div>
      </main>
    </div>
  )
}
