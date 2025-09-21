import React from 'react'
import Counter from './features/counter/Counter.jsx'
import './styles.css'

export default function App() {
  return (
    <div className="container">
      <h1>Redux – ניהול State באפליקציה</h1>
      <p className="subtitle">
        דמו קצר שמדגים שימוש ב-Redux Toolkit ו-react-redux
      </p>
      <Counter />
      <footer>
        <small>© 2025 Achinoam – Demo</small>
      </footer>
    </div>
  )
}
