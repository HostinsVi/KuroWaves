import {Link} from "react-router";
import Navbar from "../components/Navbar";

export function Weapons() {
  return (
    <div className="main-layout">
      <Navbar />
      <section className="section-header">
        <h1>Wuthering Waves <span className="highlight">Weapons</span></h1>
        <p>All Weapons in Wuthering Waves.</p>
      </section>
      <Link to="/">Go to Home</Link>
    </div>
  );
}

export default Weapons;