import { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import { supabase } from "../lib/supabase";
import Navbar from "../components/Navbar.jsx";
import clist from "../data/charactersList.json";
import "../styles/pages/user-profile.css";

const UserProfile = () => {
  const [user, setUser] = useState(null);
  const [favorites, setFavorites] = useState([]);
  const navigate = useNavigate();

  const handleLogout = async () => {
    const { error } = await supabase.auth.signOut();

    if (error) {
      console.error("Error logging out:", error.message);
      return;
    }

    navigate("/");
  };


  useEffect(() => {
    const getUser = async () => {
      const { data, error } = await supabase.auth.getUser();

      if (error) {
        console.error("Error fetching user:", error.message);
        return;
      }

      setUser(data.user);

      const { data: favoriteData, error: favoriteError } = await supabase
        .from("favorites")
        .select("character_id")
        .eq("user_id", data.user.id);

      if (favoriteError) {
        console.error("Error fetching favorites:", favoriteError.message);
        return;
      }

      const userFavorites = favoriteData.map(
        (favorite) => clist[favorite.character_id]
      );

      setFavorites(userFavorites);
    };

    getUser();
  }, []);

  return (
    <div className="main-layout">
      <Navbar />

      <h1>User Profile</h1>

      {user ? (
        <div>
          <p>Email: {user.email}</p>
          <p>User ID: {user.id}</p>

          <h2>Favorite Characters</h2>

          {favorites.length > 0 ? (
            <div className="favorites-container">
              {favorites.map((character, index) => (
                <div key={index} className="favorite-character">
                  <img src={character.image} alt={character.name} />
                  <h3>{character.name}</h3>
                </div>
              ))}
            </div>
          ) : (
            <p>You haven't favorited any characters yet.</p>
          )}
        </div>
      ) : (
        <p>Loading user...</p>
      )}
      <button onClick={handleLogout}>
        Logout
      </button>
    </div>
  );
};

export default UserProfile;
