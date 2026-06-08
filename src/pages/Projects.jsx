import "./Projects.css";
// import Navbar from "../components/Navbar";
import Todo from "../assets/To-do profile.png";
import Quize from "../assets/Quize.png";
import Weather from "../assets/weather.png"

function Projects() {
  const projects = [
    {
      title: "Quiz Application",
      image: Quize,
      description:
        "Developed an interactive quiz application using React and JavaScript. Users can answer multiple-choice questions, view scores, and track their results with a responsive user interface.",
      link: "https://quiz-application-alpha-blue.vercel.app/"
    },
    {
      title: "To-Do List App",
      image: Todo,
      description:
       "Created a task management application using React that helps users organize their daily activities efficiently. Users can add new tasks, edit existing tasks, delete completed tasks, and manage their task list. Built with reusable components and a responsive layout for better usability.",
      link: "https://to-do-list-three-omega-54.vercel.app",
    },
    {
      title: "Weather App",
      image: Weather,
      description:
        "Built a weather application using React and API integration to display real-time weather information. Users can search for different locations and view temperature, weather conditions, and other details. Designed a clean and responsive user interface with dynamic data handling.",
      link: "https://weather-app-orpin-chi-48.vercel.app",
    },
  ];

  return (
    <div className="min-h-screen bg-[#cbd8db] dark:bg-gray-950 transition duration-500">
      {/* <Navbar /> */}
    <section className="projects">
      <h1 className="uppercase tracking-[5px] text-gray-500 text-sm mb-6">My Projects</h1>

      {projects.map((project, index) => (
        <div
          key={index}
          className={`project-card ${
            index % 2 !== 0 ? "reverse" : ""
          }`}
        >
          <div className="project-image">
            <img src={project.image} alt={project.title} />
          </div>

          <div className="project-content">
            <h2  className="uppercase tracking-[5px] text-gray-500 text-sm mb-6">{project.title}</h2>
            <p>{project.description}</p>

            <a
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              className="view-btn"
            >
              View Project
            </a>
          </div>
        </div>
      ))}
    </section>
    </div>
  );
}

export default Projects;