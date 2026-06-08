// import { Link } from "react-router-dom";
import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import { FiMoon, FiSun } from "react-icons/fi";

function Navbar() {
  const [open, setOpen] = useState(false);
  const [dark, setDark] = useState(false);
const navigate = useNavigate();
 

const changeTheme = () => {
  setDark(!dark);
  document.documentElement.classList.toggle("dark");
};

  return (
    <nav className="
      flex justify-between items-center 
      px-6 md:px-12 py-5 
      bg-[#cbd8db] dark:bg-gray-900
      sticky top-0 z-50
    ">

      <h1 className="
        text-pink-500 text-xl md:text-2xl 
        font-bold uppercase tracking-[5px]
      ">
        KEERTHIKA
      </h1>


      {/* Desktop Menu */}
      <ul className="
        hidden md:flex gap-8 text-sm font-semibold
        text-gray-800 dark:text-white
      ">
        <li><Link to="/">HOME</Link></li>
        <li><Link to="/about">ABOUT</Link></li>
        <li><Link to="/projects">PROJECTS</Link></li>
        <li><Link to="/contact">CONTACT</Link></li>
      </ul>


      {/* Buttons */}
      <div className="hidden md:flex gap-4 items-center">

          <button
            onClick={changeTheme}
            className="
              text-3xl
              text-pink-500
              hover:text-pink-700
              hover:scale-125
              transition-all
              duration-300
              cursor-pointer
            "
          >
            {dark ? <FiSun /> : <FiMoon />}
          </button>


        <button
          onClick={() => navigate("/resume")}
          className="
          bg-pink-500 text-white 
          px-6 py-3 rounded-xl
          "
        >
          View Resume
        </button>

      </div>


      {/* Mobile */}
      <div
        className="md:hidden text-3xl cursor-pointer dark:text-white"
        onClick={() => setOpen(!open)}
      >
        ☰
      </div>


      {open && (
        <div className="
          absolute top-[70px] left-0 w-full
          bg-[#cbd8db] dark:bg-gray-900
          flex flex-col items-center gap-5
          py-6 md:hidden
        ">

          <Link className="dark:text-white" to="/">HOME</Link>
          <Link className="dark:text-white" to="/about">ABOUT</Link>
          <Link className="dark:text-white" to="/projects">PROJECTS</Link>
          <Link className="dark:text-white" to="/contact">CONTACT</Link>


            <button
              onClick={changeTheme}
              className="
                text-3xl
                text-pink-500
                hover:text-pink-700
                hover:scale-125
                transition-all
                duration-300
                cursor-pointer
              "
            >
              {dark ? <FiSun /> : <FiMoon />}
            </button>


          <button
            onClick={() => navigate("/resume")}
            className="
            bg-pink-500 text-white
            px-6 py-3 rounded-xl
            "
          >
            View Resume
          </button>

        </div>
      )}

    </nav>
  );
}

export default Navbar;