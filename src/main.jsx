import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import {createBrowserRouter, RouterProvider} from "react-router";
import { Characters } from "./pages/characters.jsx";

const router = createBrowserRouter([
  {path: "/",element: <App />},
  {path: "/characters",element: <Characters />},
  {path: "/tier-list",element: <div>Tier List Page</div>},
  {path: "/echoes",element: <div>Echoes Page</div>},
  {path: "/weapons",element: <div>Weapons Page</div>},
  {path: "/items",element: <div>Items Page</div>},
  {path: "/guide",element: <div>Guide Page</div>},
  {path: "/map",element: <div>Map Page</div>},
  {path: "/codes",element: <div>Codes Page</div>},
  {path: "/builder",element: <div>Builder Page</div>},
  {path: "*",element: <div>404 Not Found</div>},
]);


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>
)