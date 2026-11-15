import Navbar from "../components/Navbar";
import { useParams } from "react-router";
import clist from "../data/charactersList.json";
import "../styles/pages/character.css";


const Character = () => {
  const { id } = useParams();

  const character = clist[id];


  return (
    <div className="main-layout">
      <Navbar />
      <section className="section-character">
        <div className="character-info">
          <div className="character-image-container">
            <img src={character.image} alt={character.name} className="character-frame" />
          </div>
          <div className="character-details-container">
            <h1>{character.name}</h1>
            <p>{character.name}</p>
            <p>{character.description}</p>
            <p>{character.rarity}</p>
            <p>{character.element}</p>
            <p>{character.weapon}</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Character;