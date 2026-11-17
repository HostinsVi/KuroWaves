
import { useState } from "react";
import Navbar from "../components/Navbar";
import { useParams } from "react-router";
import { supabase } from "../lib/supabase";
import clist from "../data/charactersList.json";
import "../styles/pages/character.css";

const Character = () => {
  const { id } = useParams();
  const character = clist[id];

  const [buttonColor, setButtonColor] = useState("");

const handleFavorite = async () => {
  setButtonColor("");

  const { data: { user }, error: userError } =
    await supabase.auth.getUser();

  if (userError || !user) {
    return;
  }

  const response = await supabase
    .from("favorites")
    .insert({
      user_id: user.id,
      character_id: id,
    });

  if (response.error) {
    if (response.error.code === "23505") {
      setButtonColor("red");
    }
    return;
  }

  setButtonColor("green");
};

  if (!character) {
    return (
      <div className="main-layout">
        <Navbar />
        <h1>Character not found</h1>
      </div>
    );
  }

  return (
    <div className="main-layout">
      <Navbar />
      <section className="section-character">
        <div className="character-info">
          <div className="character-image-container">
            <img
              src={character.image}
              alt={character.name}
              className="character-frame"
            />
          </div>
          <div className="character-details-container">
            <div className="character-details">
              <h1>{character.name}</h1>
              <p>{character.name}</p>
              <p>{character.description}</p>
              <p>{character.rarity}</p>
              <p>{character.element}</p>
              <p>{character.weapon}</p>
            </div>
            <button
              onClick={handleFavorite}
              style={{ backgroundColor: buttonColor }}
            >
              Favorite This Character
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Character;
  