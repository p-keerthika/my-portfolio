// import Navbar from "../components/Navbar";
import "./About.css";
import { Link } from "react-router-dom";
import '@fortawesome/fontawesome-free/css/all.min.css';

const About = () => {
  return (
   <div className="min-h-screen bg-[#cbd8db] dark:bg-gray-950 transition duration-500">
      {/* <Navbar /> */}
     
    <section className="about-section">

      <div className="about-container">


        {/* TEXT */}

        <div className="about-text">

          <h2 className="uppercase tracking-[5px] text-gray-500 text-sm mb-6">ABOUT ME</h2>

          <h1>
            I'm <span>Keerthika</span> <br />
            Frontend Developer
          </h1>

          <p>
            I’m a passionate frontend developer who loves creating modern,
            responsive, and user-friendly websites. I enjoy building clean
            UI designs and interactive web experiences using React,
            HTML, CSS, and JavaScript.
          </p>

          <p>
            My goal is to continuously improve my development skills and
            create professional websites with smooth user experience.
          </p>
            {/* CONTACT BUTTON */}

            <div className="bottom-btn">

              <Link to="/contact">

                <button className="contact-btn">
                  Contact Me
                </button>

              </Link>

            </div>

        </div>

      </div>

      <div className="skills-section">  

         <h2 className="uppercase tracking-[5px] text-gray-500 text-sm mb-6 ">My Skills</h2>

          <div className="skills-icons">

             <div className="skill">
                  <i className="fa-brands fa-html5"></i>
                  <p>HTML</p>
              </div>  

             <div className="skill">
                  <i className="fa-brands fa-css3-alt"></i>
                  <p>CSS</p>
                </div>

                <div className="skill">
                  <i className="fa-brands fa-js"></i>
                  <p>JavaScript</p>
                </div>

                <div className="skill">
                  <i className="fa-brands fa-react"></i>
                  <p>React</p>
                </div>

                <div className="skill">
                  <i className="fa-brands fa-github"></i>
                  <p>GitHub</p>
                </div>

                <div className="skill">
                  <i className="fa-brands fa-figma"></i>
                  <p>Figma</p>
                </div> 

          </div>
      </div>

    </section>
    </div>
  );
};

export default About;