import { useRef } from "react";
// import Navbar from "../components/Navbar";
import emailjs from "@emailjs/browser";
import {
  FaGithub,
  FaLinkedin,
  FaEnvelope
} from "react-icons/fa";

import "./Contact.css";
 

function Contact() {

  const form = useRef();

  const sendEmail = (e) => {
    e.preventDefault();

    emailjs
      .sendForm(
        "service_b5zk0js",
        "template_8wju2ta",
        form.current,
        "z75EJ96T_Jlb5jL1Q"
      )
      .then(
        () => {
          alert("Message Sent Successfully!");
        },
        () => {
          alert("Failed to send message");
        }
      );

    e.target.reset();
  };

  return (
  <div className="min-h-screen bg-[#cbd8db] dark:bg-gray-950 transition duration-500">
      {/* <Navbar /> */}
    <section className="contact-section">
    

      <div className="contact-container">

        {/* LEFT SIDE */}

        <div className="contact-info">

          <h4 className="uppercase tracking-[5px] text-gray-500 text-sm mb-6">Contact Me</h4>

          <p>
            I’m a passionate frontend developer fresher looking
            for opportunities to start my career in web development.
            Feel free to contact me for job opportunities or collaborations.
          </p>

          <div className="info-box">
            <h3 className="uppercase tracking-[5px] text-gray-500 text-sm mb-6">Location</h3>
            <p>Chennai, India</p>
          </div>

          {/* SOCIAL ICONS */}

          <div className="social-icons">
      
              <a
                href="https://github.com/p-keerthika"
                target="_blank"
                rel="noreferrer"
              >
                <FaGithub />
            </a>
        
              <a
                href="https://linkedin.com/in/yourusername"
                target="_blank"
                rel="noreferrer"
            >
              <FaLinkedin />
            </a>
            

            
              <a href="mailto:keethika8855@gmail.com">
                <FaEnvelope />
              </a>
          

          </div>

        </div>

        {/* RIGHT SIDE */}

        <div className="contact-form">

          <form ref={form} onSubmit={sendEmail}>

            <input
              type="text"
              name="name"
              placeholder="Your Name"
              required
            />

            <input
              type="email"
              name="email"
              placeholder="Your Email"
              required
            />

            <textarea
              name="message"
              rows="6"
              placeholder="Your Message"
              required
            ></textarea>

            <button type="submit">
              Send Message
            </button>

          </form>

        </div>

      </div>

    </section>
  </div>);
}

export default Contact;