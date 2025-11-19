import React, { useState, useReducer } from 'react'

// Simple example: useState is perfect when you have a couple
// of unrelated values and very little logic.
function SimpleSettings() {
  const [darkMode, setDarkMode] = useState(false)
  const [fontSize, setFontSize] = useState(16)

  return (
    <div className="card">
      <h2>SimpleSettings (useState)</h2>
      <p>
        This component manages two independent pieces of state:
        <code>darkMode</code> and <code>fontSize</code>.
      </p>

      <label className="row">
        <input
          type="checkbox"
          checked={darkMode}
          onChange={(event) => setDarkMode(event.target.checked)}
        />
        Dark mode
      </label>

      <label className="row">
        Font size:
        <input
          type="number"
          value={fontSize}
          onChange={(event) => setFontSize(Number(event.target.value))}
        />
      </label>

      <div className="preview" data-dark={darkMode}>
        <p style={{ fontSize: `${fontSize}px` }}>
          Live preview text – try toggling dark mode and changing the font
          size.
        </p>
      </div>
    </div>
  )
}

// More complex & related logic: useReducer can make the code cleaner
// and keep all updates in a single place.
const initialSettings = {
  darkMode: false,
  fontSize: 16,
}

function settingsReducer(state, action) {
  switch (action.type) {
    case 'toggle_theme': {
      return {
        ...state,
        darkMode: !state.darkMode,
      }
    }
    case 'set_font_size': {
      return {
        ...state,
        fontSize: action.size,
      }
    }
    case 'reset': {
      return initialSettings
    }
    default: {
      return state
    }
  }
}

function AdvancedSettings() {
  const [settings, dispatch] = useReducer(settingsReducer, initialSettings)

  return (
    <div className="card">
      <h2>AdvancedSettings (useReducer)</h2>
      <p>
        Here the settings are part of a single object and the update logic
        lives in the reducer.
      </p>

      <label className="row">
        <input
          type="checkbox"
          checked={settings.darkMode}
          onChange={() => dispatch({ type: 'toggle_theme' })}
        />
        Dark mode
      </label>

      <label className="row">
        Font size:
        <input
          type="number"
          value={settings.fontSize}
          onChange={(event) =>
            dispatch({
              type: 'set_font_size',
              size: Number(event.target.value),
            })
          }
        />
      </label>

      <button onClick={() => dispatch({ type: 'reset' })}>
        Reset settings
      </button>

      <div className="preview" data-dark={settings.darkMode}>
        <p style={{ fontSize: `${settings.fontSize}px` }}>
          Live preview text – this is powered by the reducer state.
        </p>
      </div>
    </div>
  )
}

export default function App() {
  return (
    <div className="app">
      <h1>Choosing between useState and useReducer</h1>
      <p className="subtitle">
        The left card uses <code>useState</code> for simple state.
        The right card uses <code>useReducer</code> for more structured logic.
      </p>

      <div className="layout">
        <SimpleSettings />
        <AdvancedSettings />
      </div>
    </div>
  )
}
