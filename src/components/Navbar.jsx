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
      <select
        className="navbar-language-selector"
        defaultValue="en"
        aria-label="Select language"
      >
        <option value="en">EN</option>
        <option value="pt">PT</option>
      </select>
      <Link to="/profile" className="navbar-profile-link">
        <img src="/path/to/profile-icon.png" alt="Profile" />

      </Link>
      <Link to="/login" className="navbar-login-link">
        <img src="/path/to/login-icon.png" alt="Login" />

      </Link>
      <Link to="/register" className="navbar-register-link">
        <img src="/path/to/register-icon.png" alt="Register" />

      </Link>
    </nav>
  )
}

export default Navbar;