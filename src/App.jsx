import React from 'react'
import useToggle from './hooks/useToggle'
import './App.css'

function App() {
  const [isOpen, toggle] = useToggle(false)

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 p-6">
      <div className="max-w-md w-full bg-white shadow-md rounded-lg p-6">
        <h2 className="text-2xl font-semibold mb-4">useToggle demo</h2>

        <div className="flex items-center gap-3">
          <button
            onClick={() => toggle()}
            className="px-4 py-2 rounded bg-indigo-600 text-white hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-300"
          >
            {isOpen ? 'Close' : 'Open'}
          </button>

          <button
            onClick={() => toggle(true)}
            className="px-3 py-1 rounded border border-gray-200 text-sm hover:bg-gray-100"
          >
            Set Open
          </button>

          <button
            onClick={() => toggle(false)}
            className="px-3 py-1 rounded border border-gray-200 text-sm hover:bg-gray-100"
          >
            Set Closed
          </button>
        </div>

        <div
          className={`mt-6 p-4 rounded transition-all duration-200 ${
            isOpen ? 'bg-green-50 border border-green-200' : 'bg-red-50 border border-red-200'
          }`}
        >
          <p className="text-sm text-gray-700">The panel is currently: <strong>{isOpen ? 'Open' : 'Closed'}</strong></p>
        </div>
      </div>
    </div>
  )
}

export default App
