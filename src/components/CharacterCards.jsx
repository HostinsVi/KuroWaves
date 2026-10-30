import "../styles/components/character-cards.css";
import { Link } from "react-router";

import clist from "/src/data/charactersList.json";
// const jsonData = JSON.parse(characters);
// console.log(jsonData);

// TODO: Puxar os dados do arquivo JSON e mapear
//  para criar os cards de personagens dinamicamente.
//  ps: eu n sei usar json :)


const keys = Object.keys(clist);


const CharacterCards = () => {
  return (
    <div className="character-cards">
    {Object.keys(clist).map((key, index) => {
      return (
        <Link to={`/characters/${key}`} key={index}>
          <img src={clist[key].image} alt={clist[key].name} className="character-image" />             
        </Link>
      );
    })}
    </div>
  );
}

export default CharacterCards;

    // const CharacterCards = () => {
//   let htmlSum = '';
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