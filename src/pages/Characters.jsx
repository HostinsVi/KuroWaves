import { Link } from "react-router";
import "../styles/pages/characters.css";
import Navbar from "../components/Navbar";
import CharacterCards from "../components/CharacterCards.jsx";


const Characters = () => {
  return (
    <div className="main-layout">
      <Navbar />
      <section className="section-header">
        <h1>Wuthering Waves <span className="highlight">Characters</span></h1>
        <p>All <span style={{color: "red"}}>Colocar função pra definir quantia de personagens aqui</span> Characters in Wuthering Waves.</p>
        <Link to="/">Go to Home</Link>
      </section>

      <div className="list-characters-container">
        <div className="filter-container">
          <label for="name-search">Search</label>
          <input type="text" id="name-search" placeholder="Enter name" />
          
          <label for="filter-rarity">Rarity</label>
          <select id="filter-rarity">
            <option value="all">All</option>
            <option value="4star">4-Star</option>
            <option value="5star">5-Star</option>
          </select>

          <label for="filter-weapon-type">Weapon Type</label>
          <select id="filter-weapon-type">
            <option value="any">Any</option>
            <option value="broadblade">Broadblade</option>
            <option value="sword">Sword</option>
            <option value="pistols">Pistols</option>
            <option value="rectifier">Rectifier</option>
            <option value="gauntlets">Gauntlets</option>
          </select>

        </div>
        <CharacterCards />


        <div className="description-container">
          <p>
            Wuthering Waves boasts a colorful cast of characters.
            Discover who they are and what makes them special in this complete character list.
          </p>
          <h3>Character Elements</h3>
          <p>
            Each character in Wuthering Waves possesses a unique element that defines their 
            combat style and the type of damage they inflict. This elemental system adds depth
            to gameplay, encouraging strategic team composition and requiring players to adapt 
            to different enemy types. There are currently 6 elements in the game:
          </p>
        </div>
      </div>
    </div>
  )};

export default Characters;