import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import {createBrowserRouter, RouterProvider, Link} from "react-router";
import { Character, Characters, Tierlist, Echoes, Weapons, Items, Guide, Map, Codes, Builder, Login, UserProfile, Register } from "./pages/index.js";
import { AuthProvider } from "./context/AuthContext";


const router = createBrowserRouter([
  {path: "/",element: <App />},
  {path: "/characters",element: <Characters />},
  {path: "/tier-list",element: <Tierlist />},
  {path: "/echoes",element: <Echoes />},
  {path: "/weapons",element: <Weapons />},
  {path: "/items",element: <Items />},
  {path: "/guide",element: <Guide />},
  {path: "/map",element: <Map />},
  {path: "/codes",element: <Codes />},
  {path: "/builder",element: <Builder />},
  {path: "/characters/:id",element: <Character />},
  {path: "/profile",element: <UserProfile />},
  {path: "/login",element: <Login />},
  {path: "/register",element: <Register />},
  {path: "*",element: <div>404 Not Found<Link to="/" 
    style={{color: "var(--highlight)"}}>Voltar a Home</Link></div>}
]);


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <AuthProvider>
      <RouterProvider router={router} />
    </AuthProvider>
  </StrictMode>
)