import Navbar from "../components/Navbar";
import "../styles/pages/login.css";

const Login = () => {
  return (
    <div className="main-layout centered">
      <Navbar />

      <div className="login-layout centered">
        <h1>Login</h1>

        <form>
          <label htmlFor="email">Email:</label>
          <input
            type="email"
            id="email"
            name="email"
            required
          />

          <label htmlFor="password">Password:</label>
          <input
            type="password"
            id="password"
            name="password"
            required
          />

          <button type="submit">Login</button>
        </form>
      </div>
    </div>
  );
};

export default Login;