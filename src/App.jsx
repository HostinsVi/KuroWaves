import { useState } from 'react'
import './App.css'
import Navbar from './components/Navbar'
import RoutingCards from './components/RoutingCards'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div className="app-container">
      <header className="nav-header">
        <Navbar />
      </header>
      <main className="app-main">
        <RoutingCards />
      </main>
    </div>
  )
}

export default App
