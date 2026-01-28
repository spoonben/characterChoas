import React, { useState } from 'react'
import GeneratorSelection from './GeneratorSelection'
import DnDGenerator from './DnDGenerator'
import GenericGenerator from './GenericGenerator'

const App = () => {
  const [selectedGenerator, setSelectedGenerator] = useState(null)

  if (selectedGenerator === 'dnd') {
    return <DnDGenerator onBack={() => setSelectedGenerator(null)} />
  }

  if (selectedGenerator === 'generic') {
    return <GenericGenerator onBack={() => setSelectedGenerator(null)} />
  }

  return <GeneratorSelection onSelectGenerator={setSelectedGenerator} />
}

export default App
