import { useApp } from '../App.jsx'
import { STEP_META, NEXT_LABELS, TIME_REMAINING } from '../data.js'
import Step1Tab from '../steps/Step1Tab.jsx'
import Step2Type from '../steps/Step2Type.jsx'
import Step3Design from '../steps/Step3Design.jsx'
import Step4Triggers from '../steps/Step4Triggers.jsx'
import PreviewPanel from '../components/PreviewPanel.jsx'
import Logo from '../components/Logo.jsx'

function ProgressBar({ step }) {
  return (
    <div className="progress-bar">
      {STEP_META.map((s, i) => {
        const n = i + 1
        const isActive = n === step
        const isDone = n < step
        return (
          <div key={n} className="progress-step">
            <div className={`p-dot ${isActive ? 'active' : isDone ? 'done' : ''}`}>{n}</div>
            <div className="p-step-meta">
              <div className={`p-label ${isActive ? 'active' : ''}`}>{s.label}</div>
              <div className="p-sublabel">{s.sub}</div>
            </div>
            {n < 4 && <div className={`p-line ${isDone ? 'done' : ''}`} />}
          </div>
        )
      })}
      <div className="p-info">Step {step} of 4 · {TIME_REMAINING[step - 1]}</div>
    </div>
  )
}

export default function WizardScreen() {
  const { state, stepNext, stepBack } = useApp()
  const { step } = state

  const isLastStep = step === 4
  const nextLabel = NEXT_LABELS[step - 1]

  return (
    <div className="wizard">
      <header className="wizard-header">
        <div className="wizard-header-top">
          <Logo />
          <button className="btn-save">Save Widget <span className="btn-save-sep">▾</span></button>
        </div>
        <ProgressBar step={step} />
      </header>

      <div className="wizard-body">
        <div className="wizard-form">
          {step === 1 && <Step1Tab />}
          {step === 2 && <Step2Type />}
          {step === 3 && <Step3Design />}
          {step === 4 && <Step4Triggers />}
        </div>
        <PreviewPanel />
      </div>

      <footer className="wizard-footer">
        <button className="btn-back" onClick={stepBack}>← Back</button>
        <button className={`btn-next ${isLastStep ? 'live' : ''}`} onClick={stepNext}>
          {nextLabel}
        </button>
      </footer>
    </div>
  )
}
