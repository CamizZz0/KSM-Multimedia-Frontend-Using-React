import { BrowserRouter, Route, Link, Routes } from "react-router-dom";
import Home from "./pages/Home";
import Hobby from "./pages/Hobby";
import Dream from "./pages/Dream";
import Navigation from "./pages/Navigation";

function App() {
  return (
    <BrowserRouter>
    <nav className="flex items-center justify-between bg-blue-600 px-8 py-4 text-white shadow-md">


      <div className="flex gap-6">
        <Link to="/" className="text-xl font-bold"> My Profile </Link>
        <Link to="/Home" className="rounded-md px-3 py-2 transition hover:bg-blue-700">Home</Link>
        <Link to="/Hobby" className="rounded-md px-3 py-2 transition hover:bg-blue-700">Hobby</Link>
        <Link to="/Dream" className="rounded-md px-3 py-2 transition hover:bg-blue-700">Dream</Link>
        </div>
      </nav>

      <Routes>
        <Route path="/" element={<Navigation />} />
        <Route path="/Home" element={<Home />} />
        <Route path="/Hobby" element={<Hobby />} />
        <Route path="/Dream" element={<Dream />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;