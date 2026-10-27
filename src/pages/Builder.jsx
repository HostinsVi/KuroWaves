import { Link } from "react-router";

export function Builder() {
  return (
    <div>
      <h1>Builder Page</h1>
      <p>This is the builder page.</p>
      <Link to="/">Go to Home</Link>
    </div>
  );
}

export default Builder;