import { useApp } from '../App.jsx'
import { ICONS } from '../data.js'

function BrowserFrame({ device, state }) {
  const { step, layout, emailFirst, headline, description, ctaText, icon, position } = state
  const showPopup = step >= 3 && layout !== 'bar'
  const showBar = step >= 3 && layout === 'bar'
  const tabSide = position === 'left' ? 'lt' : 'rt'

  return (
    <div className={`browser ${device === 'mobile' ? 'mob' : 'dt'}`}>
      <div className="brow-chrome">
        <div className="dots">
          <span className="dot dr" /><span className="dot dy" /><span className="dot dg" />
        </div>
        <div className="brow-url">yoursite.com</div>
      </div>
      <div className="brow-body">
        <div className="page-sim">
          <div className="pl img" />
          <div className="pl w" />
          <div className="pl m" />
          <div className="pl w" />
          <div className="pl s" />
        </div>

        {/* Widget tab */}
        <div className={`prev-tab ${tabSide}`}>
          <div className="tab-icon">{ICONS[icon]}</div>
          <div className="tab-cta">{ctaText}</div>
        </div>

        {/* Popup */}
        {showPopup && (
          <div className="prev-popup">
            <span className="prev-popup-x">✕</span>
            {emailFirst && <div className="prev-email-field">Enter your email…</div>}
            <div className="prev-popup-title">{headline}</div>
            <div className="prev-popup-desc">{description}</div>
            <div className="prev-popup-btn">Shop Now</div>
          </div>
        )}

        {/* Floating bar */}
        {showBar && (
          <div className="prev-bar">
            <span>{headline}</span>
            <span>✕</span>
          </div>
        )}
      </div>
    </div>
  )
}

function SummaryPanel({ state }) {
  const { trigger, delay, desktopEnabled, mobileEnabled, pages, widgetName } = state
  const triggerLabel = trigger === 'delay' ? `${delay} second delay` : trigger === 'exit' ? 'Exit intent' : 'Page scroll'
  const deviceLabel = desktopEnabled && mobileEnabled ? 'Desktop + Mobile' : desktopEnabled ? 'Desktop only' : 'Mobile only'
  return (
    <div className="sum-panel">
      <div className="sum-title">Current Configuration</div>
      <div className="sum-row"><span className="sum-key">Trigger</span><span className="sum-val">{triggerLabel}</span></div>
      <div className="sum-row"><span className="sum-key">Devices</span><span className="sum-val">{deviceLabel}</span></div>
      <div className="sum-row"><span className="sum-key">Pages</span><span className="sum-val">{pages === 'all' ? 'All pages' : 'Specific pages'}</span></div>
      <div className="sum-row"><span className="sum-key">Audience</span><span className="sum-val">Everyone</span></div>
      <div className="sum-row"><span className="sum-key">Widget</span><span className="sum-val">{widgetName || 'My Widget #1'}</span></div>
    </div>
  )
}

export default function PreviewPanel() {
  const { state, update } = useApp()
  const { step, previewDevice } = state

  return (
    <div className="panel">
      <div className="panel-header">
        <span className="panel-label">Preview</span>
        <div className="dev-toggle">
          <button className={`dev-btn ${previewDevice === 'desktop' ? 'on' : ''}`} onClick={() => update({ previewDevice: 'desktop' })}>Desktop</button>
          <button className={`dev-btn ${previewDevice === 'mobile' ? 'on' : ''}`} onClick={() => update({ previewDevice: 'mobile' })}>Mobile</button>
        </div>
      </div>

      <div className="panel-body">
        {step === 4
          ? <SummaryPanel state={state} />
          : <BrowserFrame device={previewDevice} state={state} />
        }
      </div>

      <div className="panel-footer">
        <button className="btn-expand" onClick={() => alert('Full-screen preview coming soon.')}>⤢ Expand preview</button>
      </div>
    </div>
  )
}
