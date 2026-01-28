import React from 'react'
import './GeneratorSelection.css'

const GeneratorSelection = ({ onSelectGenerator }) => {
  return (
    <div className="selection-page">
      <header className="selection-header">
        <h1>Character Choas</h1>
        <p className="selection-subtitle">Choose your character generator style!</p>
      </header>

      <div className="generator-options">
        <div className="generator-card" onClick={() => onSelectGenerator('dnd')}>
          <div className="card-icon">⚔️</div>
          <h2>D&D Fantasy</h2>
          <p>Create epic fantasy characters with races, classes, quests, and magical companions!</p>
          <div className="card-features">
            <span>Fantasy Theme</span>
            <span>D&D Elements</span>
            <span>Quests & Companions</span>
          </div>
        </div>

        <div className="generator-card" onClick={() => onSelectGenerator('generic')}>
          <div className="card-icon">🎭</div>
          <h2>Generic Character</h2>
          <p>Create fun, silly characters without any fantasy theme - perfect for any setting!</p>
          <div className="card-features">
            <span>No Theme</span>
            <span>Universal</span>
            <span>Fun & Silly</span>
          </div>
        </div>
      </div>
    </div>
  )
}

export default GeneratorSelection
