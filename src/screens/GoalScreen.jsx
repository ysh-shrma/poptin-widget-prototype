import { useApp } from '../App.jsx'
import { GOALS } from '../data.js'
import Logo from '../components/Logo.jsx'

export default function GoalScreen() {
  const { pickGoal, skipToWizard } = useApp()

  return (
    <div className="goal-screen">
      <header className="goal-header">
        <Logo />
        <button className="skip-link" onClick={skipToWizard}>Skip → Advanced Mode</button>
      </header>

      <main className="goal-body">
        <h1 className="goal-h1">What do you want your widget to do?</h1>
        <p className="goal-sub">Pick a goal and we'll set smart defaults for you.</p>

        <div className="goal-grid">
          {GOALS.map(g => (
            <button key={g.id} className="goal-card" onClick={() => pickGoal(g.id)}>
              <span className="goal-icon">{g.icon}</span>
              <div className="goal-card-title">{g.title}</div>
              <div className="goal-card-desc">{g.desc}</div>
              <span className="goal-card-arrow">→</span>
            </button>
          ))}
        </div>

        <p className="goal-hint">Clicking a card takes you straight to the next step →</p>
      </main>
    </div>
  )
}
