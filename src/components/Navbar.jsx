import routingCardsArray from "../data/routingCards.js";
import "../styles/components/navbar.css";
import { Link } from "react-router";

const Navbar = () => {
  return (
    <nav className="nav-container">
      <Link to="/" className="navbar-site-title">KuroWaves</Link>
      <ul>
        {routingCardsArray.map((card, index) => (
          <li key={index}>
            <Link to={card.link}>{card.text}</Link>
          </li>
        ))}
      </ul>
      <button className="navbar-language-selector">EN</button>
    </nav>
  )
}

export default Navbar;