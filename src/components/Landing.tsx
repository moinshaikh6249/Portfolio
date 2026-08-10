import { PropsWithChildren } from "react";
import { smoother } from "./Navbar";
import "./styles/Landing.css";

const Landing = ({ children }: PropsWithChildren) => {
  const handleViewWorkClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    if (window.innerWidth > 1024 && smoother) {
      smoother.scrollTo("#work", true, "top top");
    } else {
      const workElem = document.getElementById("work");
      if (workElem) {
        workElem.scrollIntoView({ behavior: "smooth" });
      }
    }
  };

  return (
    <>
      <div className="landing-section" id="landingDiv">
        <div className="landing-container">
          <div className="landing-intro">
            <h2>Hello! I'm</h2>
            <h1>
              MOIN
              <br />
              <span>SHAIKH</span>
            </h1>
          </div>
          <div className="landing-info">
            <h3>Data Analyst | M.Sc. Data Analytics Student</h3>
            <div className="landing-pills">
              <span>SQL</span> • <span>Excel</span> • <span>Power BI</span> • <span>Data Analysis</span> • <span>Data Visualization</span>
            </div>
            <p className="landing-support-line">
              B.Sc. Information Technology Graduate | Full-Stack Development Experience | Open to Data & IT Opportunities
            </p>
            <div className="landing-cta-buttons">
              <a
                href="#work"
                onClick={handleViewWorkClick}
                className="landing-cta-btn landing-cta-primary"
                data-cursor="disable"
              >
                View My Work
              </a>
              <a
                href="/Moin_Shaikh_Resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                download="Moin_Shaikh_Resume.pdf"
                className="landing-cta-btn landing-cta-secondary"
                data-cursor="disable"
              >
                Download Resume
              </a>
            </div>
          </div>
        </div>
        {children}
      </div>
    </>
  );
};

export default Landing;
