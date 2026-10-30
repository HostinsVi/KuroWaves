import "../styles/pages/characters.css";
import Navbar from "../components/Navbar";
import CharacterCards from "../components/CharacterCards.jsx";
import elements from "../assets/images/icons/elements/elements.js";


import clist from "/src/data/charactersList.json"; // n sei se é pra ficar
// tava com preguiiça de importar direito ^

const Characters = () => {
  return (
    <div className="main-layout">
      <Navbar />
      <section className="section-header">
        <h1>Wuthering Waves <span className="highlight">Characters</span></h1>
        <p>All {Object.keys(clist).length} Characters in Wuthering Waves.</p>
      </section>

      <div className="list-characters-container">

        <div className="filter-container">
          <div className="filter-search-container">
            <label for="name-search">Search</label>
            <input type="text" id="name-search" placeholder="Enter name" />
          </div>
          
          <div className="filter-element-container">
            <label for="filter-element">Element</label>
            <div className="filter-element-buttons-container">            
              <button title="Glacio" value="glacio" ><img src={elements.glacio.icon} alt={elements.glacio.name} /></button>
              <button title="Fusion" value="fusion"><img src={elements.fusion.icon} alt={elements.fusion.name} /></button>
              <button title="Aero" value="aero"><img src={elements.aero.icon} alt={elements.aero.name} /></button>
              <button title="Electro" value="electro"><img src={elements.electro.icon} alt={elements.electro.name} /></button>
              <button title="Spectro" value="spectro"><img src={elements.spectro.icon} alt={elements.spectro.name} /></button>
              <button title="Havoc" value="havoc"><img src={elements.havoc.icon} alt={elements.havoc.name} /></button>
            </div>
          </div>

          <div className="filter-rarity-container">
            <label for="filter-rarity">Rarity</label>
            <select id="filter-rarity">
              <option value="all">All</option>
              <option value="4star">4-Star</option>
            <option value="5star">5-Star</option>
            </select>
          </div>

          <div className="filter-weapon-type-container">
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

        </div>

        <CharacterCards />
        
      </div>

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
  )};

export default Characters;