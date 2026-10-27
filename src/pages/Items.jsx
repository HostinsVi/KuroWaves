import {Link} from "react-router";

export function Items() {
  return (
    <div>
      <h1>Items Page</h1>
      <p>This is the items page.</p>
      <Link to="/">Go to Home</Link>
    </div>
  );
};

export default Items;