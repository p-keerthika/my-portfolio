// import Navbar from "../components/Navbar";
import { Link } from "react-router-dom";
import "./Home.css";


function Home() {
  return (
  //  <div className="min-h-screen w-full bg-[#cbd8db]">
    <div className="min-h-screen bg-[#cbd8db] dark:bg-gray-950 transition duration-500">  
      {/* <Navbar /> */}

      <section className="home w-full px-25 py-30">

        <div className="home-container">

          <p className="uppercase tracking-[5px] text-gray-500 text-sm mb-6">
            Welcome to my world
          </p>

          <h1 className="text-7xl font-bold leading-tight text-gray-900">
            Hi, I’m{" "}
            <span className="text-pink-500">
              Keerthika
            </span>

            <br />

            <span className="text-gray-900  dark:text-gray-300">
              Frontend Developer
            </span>
          </h1>


          <p className="mt-8 text-gray-500 text-lg leading-8 max-w-2xl">
            I build modern, responsive, and user-friendly websites using React
            and frontend technologies with clean design and smooth user experiences.
          </p>

          {/* BUTTONS */}
          <div className="flex gap-6 mt-12">
          <Link to="/Contact">
            <button className="bg-pink-500 text-white px-8 py-4 rounded-xl shadow-lg hover:-translate-y-1 duration-300">Hire Me</button>      
          </Link>


          <Link to="/projects">
            <button className="bg-white px-8 py-4 rounded-xl shadow-lg hover:-translate-y-1 duration-300">
              View Projects
            </button>
          </Link>

          </div>

        </div>

      </section>

    </div>
  );
}

export default Home;