import { Link } from "react-router";
import Navbar from "../components/Navbar";

export function Builder() {
  return (
    <div className="main-layout">
      <Navbar />
      <section className="section-header">
        <h1>Wuthering Waves <span className="highlight">Builder Planner</span></h1>
        <p>Try different builds and calculate stats.</p>
      </section>
      <Link to="/">Go to Home</Link>
    </div>
  );
}

export default Builder;