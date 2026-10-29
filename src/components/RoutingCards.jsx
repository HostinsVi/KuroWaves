import routingCardsArray from "../data/routingCards.js";
import "../styles/components/routing-cards.css";
import { Link } from "react-router";

const RoutingCards = () => {  

  return (
    <div className="cards-container">
      {routingCardsArray.map((card, index) => (
        <div key={index} className="routing-card-container">
          <Link to={card.link}>
            <div className="routing-card-image-container">
              <img src={card.image} alt={card.text} />
            </div>
            <div className="routing-card-text">
              {card.text}
            </div>
          </Link>
        </div>
      ))} 
    </div>
  )
};


export default RoutingCards;
// needs router Link on entire container
