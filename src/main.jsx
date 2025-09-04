import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import {
  createBrowserRouter,
  RouterProvider,
} from "react-router-dom";
import Home from './Pages/Home.jsx';
import About from './Pages/About.jsx';
import Contact from './Pages/Contact.jsx';
import Gooo from './Pages/gooo.jsx';
import Beshinchi from './Pages/Beshinchi.jsx';

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      { index: true, element: <Home /> },
      { path: "About", element: <About /> },
      { path: "Contact", element: <Contact /> },
      { path: "gooo", element: <Gooo/> },
      { path: "Beshinchi", element: <Beshinchi/> }

    ]
  }
]);


createRoot(document.getElementById('root')).render(
  <>
    <RouterProvider router={router} />
  </>,
)
