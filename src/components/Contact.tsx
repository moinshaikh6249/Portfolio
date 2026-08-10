import { MdArrowOutward, MdCopyright } from "react-icons/md";
import "./styles/Contact.css";

const Contact = () => {
  return (
    <div className="contact-section section-container" id="contact">
      <div className="contact-container">
        <h3>LET'S CONNECT</h3>
        <p className="contact-subtitle">
          Open to Data Analytics, Business Intelligence, Software Development, and IT opportunities.
        </p>

        <div className="contact-flex">
          <div className="contact-box">
            <h4>Email</h4>
            <p>
              <a href="mailto:moinshaikh6249@gmail.com" data-cursor="disable">
                moinshaikh6249@gmail.com
              </a>
            </p>
            <h4>Status</h4>
            <p className="contact-status">FRESHER | OPEN TO WORK</p>
            <h4>Location</h4>
            <p className="contact-location">Kharghar, Maharashtra, India</p>
          </div>
          <div className="contact-box">
            <h4>Social & Resume</h4>
            <a
              href="https://github.com/moinshaikh6249"
              target="_blank"
              rel="noreferrer"
              data-cursor="disable"
              className="contact-social"
            >
              Github <MdArrowOutward />
            </a>
            <a
              href="https://linkedin.com/in/moinshaikh26"
              target="_blank"
              rel="noreferrer"
              data-cursor="disable"
              className="contact-social"
            >
              Linkedin <MdArrowOutward />
            </a>
            <a
              href="/Moin_Shaikh_Resume.pdf"
              target="_blank"
              rel="noreferrer"
              download="Moin_Shaikh_Resume.pdf"
              data-cursor="disable"
              className="contact-social"
            >
              Resume PDF <MdArrowOutward />
            </a>
          </div>
          <div className="contact-box">
            <h2>
              Moin Shaikh <br />
              <span>Data Analyst | M.Sc. Data Analytics Student</span>
            </h2>
            <h5>
              Designed & Developed by Moin Shaikh <MdCopyright /> 2026
            </h5>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
