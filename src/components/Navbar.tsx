import { useEffect } from "react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import HoverLinks from "./HoverLinks";
import { gsap } from "gsap";
import "./styles/Navbar.css";

gsap.registerPlugin(ScrollTrigger);
export let smoother: any;

const Navbar = () => {
  useEffect(() => {
    smoother = {
      scrollTop: (value?: number) => {
        if (typeof value === "number") {
          window.scrollTo({ top: value, behavior: "instant" as ScrollBehavior });
        }
        return window.scrollY;
      },
      paused: (isPaused?: boolean) => {
        if (typeof isPaused === "boolean") {
          document.body.style.overflowY = isPaused ? "hidden" : "auto";
        }
        return document.body.style.overflowY === "hidden";
      },
      scrollTo: (target: any, smooth?: boolean) => {
        if (!target) return;
        const elem = typeof target === "string" ? document.querySelector(target) : target;
        if (elem) {
          elem.scrollIntoView({ behavior: smooth !== false ? "smooth" : "auto" });
        }
      },
      refresh: () => {
        ScrollTrigger.refresh();
      },
    };

    smoother.scrollTop(0);
    smoother.paused(true);

    let links = document.querySelectorAll(".header ul a");
    links.forEach((elem) => {
      let element = elem as HTMLAnchorElement;
      element.addEventListener("click", (e) => {
        e.preventDefault();
        let elemTarget = e.currentTarget as HTMLAnchorElement;
        let section = elemTarget.getAttribute("data-href") || elemTarget.getAttribute("href");
        if (section && smoother) {
          smoother.scrollTo(section, true);
        }
      });
    });
    window.addEventListener("resize", () => {
      ScrollTrigger.refresh();
    });
  }, []);
  return (
    <>
      <div className="header">
        <a href="/#" className="navbar-title" data-cursor="disable">
          MOIN SHAIKH
        </a>
        <a
          href="mailto:moinshaikh6249@gmail.com"
          className="navbar-connect"
          data-cursor="disable"
        >
          moinshaikh6249@gmail.com
        </a>
        <ul>
          <li>
            <a data-href="#about" href="#about">
              <HoverLinks text="ABOUT" />
            </a>
          </li>
          <li>
            <a data-href="#work" href="#work">
              <HoverLinks text="WORK" />
            </a>
          </li>
          <li>
            <a data-href="#contact" href="#contact">
              <HoverLinks text="CONTACT" />
            </a>
          </li>
        </ul>
      </div>

      <div className="landing-circle1"></div>
      <div className="landing-circle2"></div>
      <div className="nav-fade"></div>
    </>
  );
};

export default Navbar;
