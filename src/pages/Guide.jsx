import {Link} from "react-router";

export function Guide() {
  return (
    <div>
      <h1>Guide Page</h1>
      <p>This is the guide page.</p>
      <Link to="/">Go to Home</Link>
    </div>
  );
}

export default Guide;