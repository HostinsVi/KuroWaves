import routingCardsArray from "../data/routingCards.js";
import "../styles/navbar.css";

export default function Navbar() {
  return (
    <nav className="navbar">
      <a href="/" className="navbar-site-title">KuroWaves</a>
      <ul>
        {routingCardsArray.map((card, index) => (
          <li key={index}>
            <a href={card.link}>{card.text}</a>
          </li>
        ))}
      </ul>
      <button className="navbar-language-selector">EN</button>
    </nav>
  )
}