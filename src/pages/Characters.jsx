import { Link } from "react-router";

export function Characters() {
  return (
    <div>
      <h1>Characters Page</h1>
      <p>This is the characters page.</p>
      <Link to="/">Go to Home</Link>
    </div>
  );
}

export default Characters;