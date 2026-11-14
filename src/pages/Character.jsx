import Navbar from "../components/Navbar";
import { useParams } from "react-router";
import clist from "../data/charactersList.json";

const Character = () => {
  const { id } = useParams();

  const character = clist[id];


  return (
    <div className="main-layout">
      <Navbar />
      <section className="section-character">
        <h1>{character.name}</h1>
        <img src={character.image} alt={character.name} />
        <p>{character.rarity}</p>
        <p>{character.element}</p>
        <p>{character.weapon}</p>
      </section>
    </div>
  );
};

export default Character;