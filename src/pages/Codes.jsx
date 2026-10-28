import { Link } from "react-router";
import Navbar from "../components/Navbar";

export function Codes() {
  return (
    <div className="main-layout">
      <Navbar />
      <section className="section-header">
        <h1>Wuthering Waves <span className="highlight">Codes</span> for October 2026</h1>
        <p>All codes that you can redeem in Wuthering Waves for free rewards.</p>
      </section>
      <Link to="/">Go to Home</Link>
    </div>
  );
}

export default Codes;