import {Link} from "react-router";
import Navbar from "../components/Navbar";


export function Items() {
  return (
    <div className="main-layout">
      <Navbar />
      <section className="section-header">
        <h1>Wuthering Waves <span className="highlight">Items</span></h1>
        <p>Complete list of all items.</p>
      </section>
      <Link to="/">Go to Home</Link>
    </div>
  );
};

export default Items;