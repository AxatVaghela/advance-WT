import { useState } from 'react'
import './App.css'
import UseReducerDemo from './components/UseReducerDemo'
import UseMemoDemo from './components/UseMemoDemo'
import UseCallbackDemo from './components/UseCallbackDemo'
import UseContextDemo from './components/UseContextDemo'
import UseEffectDemo from './components/UseEffectDemo'
import CustomHookDemo from './components/CustomHookDemo'

const tabs = [
  { key: 'useReducer', label: 'useReducer', component: UseReducerDemo },
  { key: 'useMemo', label: 'useMemo', component: UseMemoDemo },
  { key: 'useCallback', label: 'useCallback', component: UseCallbackDemo },
  { key: 'useContext', label: 'useContext', component: UseContextDemo },
  { key: 'useEffect', label: 'useEffect', component: UseEffectDemo },
  { key: 'customHook', label: 'Custom Hook', component: CustomHookDemo },
]

function App() {
  const [activeTab, setActiveTab] = useState('useReducer')

  const ActiveComponent = tabs.find(t => t.key === activeTab).component

  return (
    <div>
      <h1 className="app-title">React Hooks Demos</h1>
      <div className="tabs">
        {tabs.map(tab => (
          <button
            key={tab.key}
            className={activeTab === tab.key ? 'active' : ''}
            onClick={() => setActiveTab(tab.key)}
          >
            {tab.label}
          </button>
        ))}
      </div>
      <div className="demo-panel">
        <ActiveComponent />
      </div>
    </div>
  )
}

export default App
