 import "./Resume.css"

function Resume() {
  return (
    <div className="resume-page min-h-screen bg-[#cbd8db] dark:bg-gray-950 transition duration-500">

      <div className="resume-preview">
        <img 
          src="/Keerthika-resume.png" 
          alt="Keerthika P Resume" 
          style={{ width: '100%', maxWidth: '800px', margin: '0 auto', display: 'block' }} 
        />
       </div>    


      <div className="download-section">
        <a 
          href="/Keerthika.pdf"
          download="Keerthika-resume.pdf"
          className="download-btn"
        >
          Download Resume
        </a>
      </div>

    </div>
  );
}

export default Resume;