import "../styles/components/character-cards.css";
import { Link } from "react-router";

import clist from "/src/data/charactersList.json";



// TODO: 



const CharacterCards = () => {
  return (
    <div className="character-cards">
    {Object.keys(clist).map((characterId) => {
      return (
        <Link to={`/characters/${characterId}`} key={characterId}>
          <img 
            src={clist[characterId].image} 
            alt={clist[characterId].name} 
            className="character-image" 
          />             
        </Link>
      );
    })}
    </div>
  );
}

export default CharacterCards;

    // const CharacterCards = () => {
//   var htmlSum = '';
//   for(let instance of keys) {
//     htmlSum += `
//       <Link to={`/character/${instance}`} key={instance}>
//         <img src={clist[instance].image} alt={clist[instance].name} />
//       </Link>
//     `;
//   }
//   return htmlSum;
// }

// const CharacterCardsResult = () => {
//   return (
//     <div>
//       {CharacterCards()}
//     </div>
//   )
// }

// export default CharacterCardsResult;