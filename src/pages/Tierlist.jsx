import {Link} from "react-router";
import Navbar from "../components/Navbar";


export function Tierlist() {
  return (
    <div className="main-layout">
      <Navbar />
      <section className="section-header">
        <h1>Tierlist Page</h1>
        <p>This is the tierlist page.</p>
      </section>
      <Link to="/">Go to Home</Link>
    </div>
  );
}

export default Tierlist;