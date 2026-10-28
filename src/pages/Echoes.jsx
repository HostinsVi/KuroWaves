import {Link} from "react-router";
import Navbar from "../components/Navbar";

export function Echoes() {
  return (
    <div className="main-layout">
      <Navbar />
      <section className="section-header">
        <h1>Wuthering Waves <span className="highlight">Echoes</span></h1>
        <p>All <span className="highlight">247</span> Echoes in Wuthering Waves.</p>
      </section>
      <Link to="/">Go to Home</Link>
    </div>
  );
}

export default Echoes;