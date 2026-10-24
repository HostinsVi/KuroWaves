
import "../styles/navbar.css";

export default function Navbar() {
  return (
    <nav className="navbar">
      <a href="/" className="navbar-site-title">KuroWaves</a>
      <ul>
        <li><a href="/characters">Characters</a></li>
        <li><a href="/tier-list">Tier List</a></li>
        <li><a href="/echos">Echoes</a></li>
        <li><a href="/weapons">Weapons</a></li>
        <li><a href="/items">Items</a></li>
        <li><a href="/guide">Game Guide</a></li>
        <li><a href="/map">Map</a></li>
        <li><a href="/codes">Codes</a></li>
        <li><a href="/builder">Builder</a></li>
      </ul>
      <button className="navbar-language-selector">EN</button>
    </nav>
  )
}