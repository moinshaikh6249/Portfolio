import "./styles/Work.css";
import WorkImage from "./WorkImage";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

import { useState } from "react";
import ProjectModal, { ProjectData } from "./ProjectModal";

const projects: ProjectData[] = [
  {
    num: "01",
    title: "Smart Attendance System",
    subtitle: "BLE & QR-Based Attendance System",
    category: "Mobile & IoT App",
    description:
      "Developed a smart attendance system using Bluetooth Low Energy (BLE) and QR verification to streamline classroom attendance and reduce manual attendance processing.",
    problem:
      "Manual attendance can be time-consuming and difficult to manage efficiently.",
    solution:
      "A BLE and QR-based attendance system for streamlined attendance verification.",
    features: [
      "BLE detection",
      "QR verification",
      "Attendance tracking",
      "Student management",
      "Firebase/Firestore integration",
    ],
    metric: "250+ Users",
    tools: "Flutter • Firebase • BLE • QR Code • Cloud Firestore",
    image: "/images/smart_attendance.png",
    github: "https://github.com/moinshaikh6249",
  },
  {
    num: "02",
    title: "Wind & Sunset Camp",
    subtitle: "Full-Stack Booking Platform",
    category: "Full-Stack Web Platform",
    description:
      "Built a full-stack camping booking platform for a live business, covering customer booking flows, authentication, admin management, gallery, reviews, messages, and database operations.",
    problem:
      "A live camping business needed a digital booking and management platform.",
    solution:
      "A full-stack booking platform with customer-facing and admin functionality.",
    features: [
      "Booking flow",
      "Authentication",
      "Camp/package management",
      "Gallery",
      "Reviews",
      "Messages",
      "Admin dashboard",
      "Database management",
    ],
    metric: "20–30 Bookings",
    tools: "Next.js • React.js • Tailwind CSS • Node.js • Express.js • MongoDB",
    image: "/images/camping_platform.png",
    github: "https://github.com/moinshaikh6249",
  },
  {
    num: "03",
    title: "Data Analytics & BI",
    subtitle: "Data Analysis & Visualization",
    category: "Data Analysis & Visualization",
    description:
      "Analyzed structured datasets using SQL and Excel and created dashboards and visualizations to identify trends, patterns, KPIs, and actionable insights.",
    problem:
      "Raw datasets need structured analysis and visualization to identify meaningful insights.",
    solution:
      "Analyze datasets using SQL/Excel and visualize findings through Power BI/dashboarding.",
    features: [
      "Data analysis",
      "SQL queries",
      "Excel analysis",
      "Power BI dashboards",
      "KPI visualization",
      "Trend identification",
      "Business insights",
    ],
    tools: "SQL • Microsoft Excel • Power BI • Statistics • Data Visualization",
    image: "/images/data_analytics.png",
    github: "https://github.com/moinshaikh6249",
  },
];

const Work = () => {
  const [selectedProject, setSelectedProject] = useState<ProjectData | null>(null);

  useGSAP(() => {
    let translateX: number = 0;

    function setTranslateX() {
      const box = document.getElementsByClassName("work-box");
      if (!box || box.length === 0) return;
      const rectLeft = document
        .querySelector(".work-container")!
        .getBoundingClientRect().left;
      const rect = box[0].getBoundingClientRect();
      const parentWidth = box[0].parentElement!.getBoundingClientRect().width;
      let padding: number =
        parseInt(window.getComputedStyle(box[0]).padding) / 2;
      translateX = rect.width * box.length - (rectLeft + parentWidth) + padding;
    }

    setTranslateX();

    let timeline = gsap.timeline({
      scrollTrigger: {
        trigger: ".work-section",
        start: "top top",
        end: `+=${translateX}`,
        scrub: true,
        pin: true,
        id: "work",
      },
    });

    timeline.to(".work-flex", {
      x: -translateX,
      ease: "none",
    });

    return () => {
      timeline.kill();
      ScrollTrigger.getById("work")?.kill();
    };
  }, []);

  return (
    <>
      <div className="work-section" id="work">
        <div className="work-container section-container">
          <h2>
            My <span>Work</span>
          </h2>
          <div className="work-flex">
            {projects.map((project, index) => (
              <div className="work-box" key={index}>
                <div className="work-info">
                  <div className="work-title">
                    <h3>{project.num}</h3>

                    <div>
                      <h4>{project.title}</h4>
                      <p>{project.subtitle}</p>
                    </div>
                  </div>
                  {project.metric && (
                    <div className="work-metric-badge">
                      <span>{project.metric}</span>
                    </div>
                  )}
                  <h4>Tools and features</h4>
                  <p>{project.tools}</p>
                  <button
                    className="work-details-btn"
                    onClick={() => setSelectedProject(project)}
                    data-cursor="disable"
                  >
                    Project Details
                  </button>
                </div>
                <WorkImage
                  image={project.image}
                  alt={project.title}
                  link={project.github}
                />
              </div>
            ))}
          </div>
        </div>
      </div>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </>
  );
};

export default Work;
