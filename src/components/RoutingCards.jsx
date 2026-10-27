import routingCardsArray from "../data/routingCards.js";
import "../styles/routingCards.css";


export default function RoutingCards() {  

  return (
    routingCardsArray.map((card, index) => (
      <div key={index} className="routing-card-container">
        <div className="routing-card-image-container">
          <img src={card.image} alt={card.text} />
        </div>
        <div className="routing-card-text">
          <a href={card.link}>{card.text}</a>
        </div>
      </div>
    ))
  )
}

// needs router onClick(func) on img element
