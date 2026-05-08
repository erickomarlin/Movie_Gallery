import { Link } from "react-router-dom";

function Navbar(): any {
  return (
    <div
      id="navbar"
      className="w-full h-12 text-[#4444dd] font-bold flex  justify-between p-4 bg-black"
    >
      <div id="app-name">
        <Link to="/" className="hover:scale-105 cursor-pointer">
          Movie App
        </Link>
      </div>
      <div id="pages" className="flex justify-between w-32">
        <Link to="/" className="hover:scale-105 cursor-pointer">
          Home
        </Link>
        <Link to="/favorites" className="hover:scale-105 cursor-pointer">
          Favorites
        </Link>
      </div>
    </div>
  );
}

export default Navbar;
