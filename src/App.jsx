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
        <h1>Wuthering Waves <span className="highlight">Database & Wiki</span></h1>
        <p>
          The second most comprehensive Wuthering Waves database and wiki 
          with all information on characters and their builds, echoes, 
          items, weapons, a tier list and much more. Other dude made it first,
          we just copied it for uni lul.
        </p>
        <div className="cards-container">
         <RoutingCards />
        </div>
      </main>
    </div>
  )
}

export default App;
