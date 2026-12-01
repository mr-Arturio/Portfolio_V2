import React from "react";
import Link from "next/link";

const Footer = () => {
  return (
    <footer>
      <nav>
        <div className="nav-links-container">
          <ul className="nav-links">
            <li>
              <Link href="#about">About</Link>
            </li>
            <li>
              <Link href="#experience">Experience</Link>
            </li>
            <li>
              <Link href="#projects">Projects</Link>
            </li>
            <li>
              <Link href="#publications">Publications</Link>
            </li>
            <li>
              <Link href="#contact">Contact</Link>
            </li>
          </ul>
        </div>
      </nav>
      <p className="rights">Copyright &#169; 2026 Artur T. All Rights Reserved.</p>
      <p className="rights icon-credit">
        Icons from{" "}
        <a href="https://uxwing.com/" target="_blank" rel="noreferrer">
          UXWing
        </a>
      </p>
    </footer>
  );
};

export default Footer;
