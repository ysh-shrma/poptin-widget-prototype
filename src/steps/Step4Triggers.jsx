import { useApp } from '../App.jsx'
import { Checkbox, Expandable } from '../components/ui.jsx'

export default function Step4Triggers() {
  const { state, update, quickLaunch } = useApp()
  const { trigger, delay, desktopEnabled, mobileEnabled, pages } = state

  return (
    <div className="step-content">
      <h2 className="step-heading">When &amp; Who Sees It</h2>
      <p className="step-sub">Configure when your popup triggers and who it targets.</p>

      <div className="ess-box">
        <div className="ess-header">Essential — set these before going live</div>
        <div className="ess-body">

          {/* Devices */}
          <div className="frow" style={{ marginBottom: 0 }}>
            <label className="flabel">Devices</label>
            <div className="cbgroup">
              <Checkbox label="Desktop" checked={desktopEnabled} onChange={v => update({ desktopEnabled: v })} />
              <Checkbox label="Mobile"  checked={mobileEnabled}  onChange={v => update({ mobileEnabled: v })} />
            </div>
          </div>

          {/* Open behaviour */}
          <div className="frow" style={{ marginBottom: 0 }}>
            <label className="flabel">When to open the popup</label>
            <select className="finput" style={{ maxWidth: 300 }}>
              <option>Open the pop-up on click (tab click)</option>
              <option>Open the pop-up on hover</option>
            </select>
          </div>

          {/* Trigger */}
          <div className="frow" style={{ marginBottom: 0 }}>
            <label className="flabel">Trigger — when does it appear?</label>
            <div className="trg-list">

              <TriggerOption
                id="delay" label="Time delay" selected={trigger === 'delay'}
                badge={null}
                onSelect={() => update({ trigger: 'delay' })}
              >
                <div className="trg-detail">
                  Show after&nbsp;
                  <input
                    type="number" value={delay} min={0}
                    onChange={e => update({ delay: Number(e.target.value) })}
                    className="trg-num"
                  />
                  &nbsp;seconds on page
                </div>
                {trigger === 'delay' && (
                  <div className="trg-hint">✦ 5s delay increases engagement ~30% vs. instant display</div>
                )}
              </TriggerOption>

              <TriggerOption
                id="scroll" label="Page scroll" selected={trigger === 'scroll'}
                onSelect={() => update({ trigger: 'scroll' })}
              >
                <div className="trg-detail">
                  Show after&nbsp;
                  <input type="number" defaultValue={50} className="trg-num" />
                  &nbsp;% scrolled down the page
                </div>
              </TriggerOption>

              <TriggerOption
                id="exit" label="Exit Intent" selected={trigger === 'exit'}
                badge="★ Best for cart abandonment"
                onSelect={() => update({ trigger: 'exit' })}
              >
                <div className="trg-detail">Fires when visitor moves cursor toward the browser close / back button.</div>
              </TriggerOption>

            </div>
          </div>

          {/* Pages */}
          <div className="frow" style={{ marginBottom: 0 }}>
            <label className="flabel">Show on pages</label>
            <div className="pages-list">
              <label className={`pages-opt ${pages === 'all' ? 'on' : ''}`} onClick={() => update({ pages: 'all' })}>
                <div className={`rdot-sm ${pages === 'all' ? 'on' : ''}`} />
                All pages
              </label>
              <label className={`pages-opt ${pages === 'specific' ? 'on' : ''}`} onClick={() => update({ pages: 'specific' })}>
                <div className={`rdot-sm ${pages === 'specific' ? 'on' : ''}`} />
                Specific pages only
              </label>
            </div>
          </div>

        </div>
      </div>

      <Expandable title="Advanced Targeting" hint="cart value, order history, schedule, traffic source, country, OS">
        <p className="adv-hint">Most users skip these on their first widget. Configure them later from the widget dashboard.</p>
        {['Cart targeting', 'Order history targeting', 'Date scheduling', 'Traffic source', 'OS and Browsers'].map(label => (
          <div key={label} className="adv-rule-row">
            <span className="adv-rule-label">{label}</span>
            <button className="btn-add-rule" type="button">+ Add Rule</button>
          </div>
        ))}
        <div className="adv-rule-row">
          <span className="adv-rule-label">Country targeting</span>
          <select className="finput" style={{ width: 160, fontSize: 12 }}>
            <option>All countries</option>
            <option>United States</option>
            <option>United Kingdom</option>
          </select>
        </div>
      </Expandable>

      <div className="ql-box">
        <div className="ql-title">Quick option: Launch with Recommended Settings</div>
        <p className="ql-desc">5s delay · all pages · all devices · all visitors. You can fine-tune later.</p>
        <button className="btn-ql" type="button" onClick={quickLaunch}>
          Launch with Recommended Settings →
        </button>
      </div>
    </div>
  )
}

function TriggerOption({ id, label, badge, selected, onSelect, children }) {
  return (
    <div className="trg-opt">
      <div className="trg-row" onClick={onSelect}>
        <label className={`rpill ${selected ? 'on' : ''}`}>
          <div className="rdot" />
          {label}
        </label>
        {badge && <span className="trg-badge">{badge}</span>}
      </div>
      {selected && children}
    </div>
  )
}
