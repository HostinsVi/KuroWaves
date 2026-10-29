import { useState } from 'react'
import './App.css'
import Navbar from './components/Navbar.jsx'
import RoutingCards from './components/RoutingCards.jsx'

const App = () => {
  const [count, setCount] = useState(0)

  return (
    <div className="main-layout">
      <Navbar />
      <main className="app-main">
        <section className="section-header">
          <h1>Wuthering Waves <span className="highlight">Database & Wiki</span></h1>
          <p>
            The second most comprehensive Wuthering Waves database and wiki 
            with all information on characters and their builds, echoes, 
            items, weapons, a tier list and much more. Other dude made it first,
            we just copied it for uni lul.
          </p>
        </section>
        <RoutingCards />
      </main>
    </div>
  )
}

export default App;
