
import routingCardsArray from "../data/routingCards.js";
import "../styles/components/navbar.css";
import { Link } from "react-router";
import { useAuth } from "../context/AuthContext";

const Navbar = () => {
  const { user, isAuthLoading } = useAuth();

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

      {!isAuthLoading && (
        <Link
          to={user ? "/profile" : "/login"}
          className="navbar-profile-link"
          aria-label={user ? "Go to profile" : "Go to login"}
          title={user ? "Profile" : "Login"}
        >
          <img
            src="/src/assets/images/icons/profileIcon.png"
            alt="Account"
            className="navbar-profile-icon"
          />
        </Link>
      )}
    </nav>
  );
};

export default Navbar;
