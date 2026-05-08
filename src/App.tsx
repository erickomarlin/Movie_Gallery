import "./App.css";
import Home from "./pages/Home";
import Favorites from "./pages/Favorites";
import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import { MovieProvider } from "../contexts/MovieContexts";

function App() {
  return (
    <MovieProvider>
      <Navbar />
      <main className="bg-[#2c2a2a] text-white h-full font-[Arial] pb-10 pt-10">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/favorites" element={<Favorites />} />
        </Routes>
      </main>
    </MovieProvider>
  );
}

export default App;
