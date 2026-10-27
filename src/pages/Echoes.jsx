import {Link} from "react-router";

export function Echoes() {
  return (
    <div>
      <h1>Echoes Page</h1>
      <p>This is the echoes page.</p>
      <Link to="/">Go to Home</Link>
    </div>
  );
}

export default Echoes;