import "./styles/Career.css";

const Career = () => {
  return (
    <div className="career-section section-container">
      <div className="career-container">
        <h2>
          Education <span>&</span>
          <br /> Leadership
        </h2>
        <div className="career-info">
          <div className="career-timeline">
            <div className="career-dot"></div>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>M.Sc. Data Analytics</h4>
                <h5>Pillai College of Arts, Commerce and Science</h5>
              </div>
              <h3>2026–2028</h3>
            </div>
            <p>
              Currently pursuing M.Sc. Data Analytics with coursework including Data Analytics with Advanced Excel, Research Methodology, Computer Forensics, Statistics, Business Intelligence, and Data Visualization.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>B.Sc. Information Technology</h4>
                <h5>Ramsheth Thakur College of Commerce & Science</h5>
              </div>
              <h3>2023–2026</h3>
            </div>
            <p>
              Graduated with First Class Distinction with a CGPA of 9+/10, building a strong foundation in software development, databases, programming, and web technologies.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>VICE PRESIDENT — STUDENT COUNCIL</h4>
                <h5>Ramsheth Thakur College of Commerce & Science</h5>
              </div>
              <h3>LEADERSHIP</h3>
            </div>
            <p>
              Coordinated 36 student volunteers and contributed to planning and execution of college-level technical events including Techno Brink and Techno Clash, with 400+ attendees.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>STUDENT OF THE YEAR</h4>
                <h5>Ramsheth Thakur College of Commerce & Science</h5>
              </div>
              <h3>2025–2026</h3>
            </div>
            <p>
              Awarded Student of the Year in B.Sc. Information Technology for outstanding academic performance, leadership, and active contributions to campus technical events.
            </p>
          </div>
        </div>

        <div className="certifications-block">
          <h3 className="certifications-heading">Certifications <span>& Verified Learning</span></h3>
          <div className="certifications-grid">
            <div className="certification-card">
              <h4>IBM SkillsBuild</h4>
              <p>Introduction to Databases and SQL Querying</p>
            </div>
            <div className="certification-card">
              <h4>IBM SkillsBuild</h4>
              <p>Principles of Data Literacy</p>
            </div>
            <div className="certification-card">
              <h4>MKCL</h4>
              <p>Basics of Data Analytics & Data Visualisation (Power BI)</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Career;
