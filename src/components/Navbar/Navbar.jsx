import React from "react";
import "./Navbar.css";
import { Link } from "react-scroll";

function Navbar() {
  return (
    <div>
      <div className="navContainer">
        <h1>PORTFOLIO</h1>
        <ul>
          <Link to="home" smooth={true} duration={400} activeClass="active" spy={true}>
            {" "}
            <li>Home</li>{" "}
          </Link>
          <Link to="about" smooth={true} duration={400} activeClass="active" spy={true} >
            <li>About</li>
          </Link>
          <Link to="projects" smooth={true} duration={400} activeClass="active" spy={true} >
            {" "}
            <li>Projects</li>
          </Link>
          <Link to="contact" smooth={true} duration={400} activeClass="active" spy={true} >
            {" "}
            <li>Contact</li>
          </Link>
        </ul>
      </div>
    </div>
  );
}

export default Navbar;
