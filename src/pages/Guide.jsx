import {Link} from "react-router";
import Navbar from "../components/Navbar";

export function Guide() {
  return (
    <div className="main-layout">
      <Navbar />
      <section className="section-header">
        <h1>Wuthering Waves <span className="highlight">Guide</span></h1>
        <p>A comprehensive guide to help you navigate the world of Wuthering Waves.</p>
      </section>
      <Link to="/">Go to Home</Link>
    </div>
  );
}

export default Guide;