import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import GameSetup from './pages/GameSetup'
import GameBoard from './pages/GameBoard'
import GameEnd from './pages/GameEnd'
import { Toast } from './components/ui'

function App() {
  return (
    <div className="min-h-screen bg-gray-900 text-gray-100">
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/setup" element={<GameSetup />} />
        <Route path="/game" element={<GameBoard />} />
        <Route path="/end" element={<GameEnd />} />
      </Routes>
      <Toast />
    </div>
  )
}

export default App
