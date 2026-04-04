import { createContext, useContext, useState } from 'react'
import { initialState, GOAL_DEFAULTS } from './data.js'
import GoalScreen from './screens/GoalScreen.jsx'
import WizardScreen from './screens/WizardScreen.jsx'
import SuccessScreen from './screens/SuccessScreen.jsx'

const AppContext = createContext(null)
export const useApp = () => useContext(AppContext)

export default function App() {
  const [state, setState] = useState(initialState)
  const update = (changes) => setState(prev => ({ ...prev, ...changes }))

  const pickGoal = (goalId) => {
    update({ goal: goalId, ...GOAL_DEFAULTS[goalId], screen: 'wizard', step: 1 })
  }

  const stepNext = () => {
    if (state.step < 4) update({ step: state.step + 1 })
    else update({ screen: 'success' })
  }

  const stepBack = () => {
    if (state.step > 1) update({ step: state.step - 1 })
    else update({ screen: 'goal' })
  }

  const goToGoal = () => update({ screen: 'goal', step: 1 })
  const skipToWizard = () => update({ screen: 'wizard', step: 1 })
  const quickLaunch = () => update({ trigger: 'delay', delay: 5, desktopEnabled: true, mobileEnabled: true, pages: 'all', screen: 'success' })

  return (
    <AppContext.Provider value={{ state, update, pickGoal, stepNext, stepBack, goToGoal, skipToWizard, quickLaunch }}>
      <div className="outer-bg">
        <div className="app-shell">
          {state.screen === 'goal'    && <GoalScreen />}
          {state.screen === 'wizard'  && <WizardScreen />}
          {state.screen === 'success' && <SuccessScreen />}
        </div>
      </div>
    </AppContext.Provider>
  )
}
