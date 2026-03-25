import { createBrowserRouter } from "react-router-dom";
import Home from './pages/Home';
import Contact from './pages/Contact';
import Profile from './pages/Profile';
import About from "./pages/About";

const router = createBrowserRouter([

    {
        path: "/", 
        element: <Home /> 
    },
    {
        path: "/profile", 
        element: <Profile /> 
    },
    {
        path: "/contact", 
        element: <Contact /> 
    },
    {
        path: "/about",
        element: <About />
    },
])

export default router