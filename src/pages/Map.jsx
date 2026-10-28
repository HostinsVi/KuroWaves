import {Link} from "react-router";
import Navbar from "../components/Navbar";

export function Map() {
  return (
    <div className="main-layout">
      <Navbar />
      <section className="section-header">
        <h1>Wuthering Waves <span className="highlight">Interactive Map</span></h1>
        <p>Explore the world of Wuthering Waves with our interactive map.</p>
      </section>
      <Link to="/">Go to Home</Link>
    </div>
  );
}

export default Map;