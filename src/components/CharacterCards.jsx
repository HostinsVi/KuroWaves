import "../styles/components/character-cards.css";
import { Link } from "react-router";

// import characters from "/src/data/charactersList.json";
// const jsonData = JSON.parse(characters);
// console.log(jsonData);

// TODO: Puxar os dados do arquivo JSON e mapear
//  para criar os cards de personagens dinamicamente.
//  ps: eu n sei usar json :)

const CharacterCards = () => {
  return (
    <div className="character-cards">
      {/* {characters.characters.map((character, index) => (
        <Link key={index} to={`/characters/${character.id}`} >
          <div key={index} className="character-card">
            <img src={character.image} alt={character.name} />
            <h3>{character.name}</h3>
            <p>{character.description}</p>
          </div>
        </Link>
      ))} */}
    </div>
  );
}

export default CharacterCards;