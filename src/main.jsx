import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import {createBrowserRouter, RouterProvider} from "react-router";
import { Character, Characters, Tierlist, Echoes, Weapons, Items, Guide, Map, Codes, Builder } from "./pages/index.js";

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
  {path: "*",element: <div>404 Not Found</div>}
]);


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>
)