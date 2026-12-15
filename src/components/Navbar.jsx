import { useState, useEffect } from "react";
import ThemeToggle from "./ThemeToggle";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
    const [active, setActive] = useState("home");

  const links = [
    ["home", "Home"],
    ["about", "About"],
    ["skills", "Skills"],
    ["projects", "Projects"],
    ["contact", "Contact"],
  ];

  // same inline styles your script.js applied to open the mobile menu
  const mobileMenuStyle = {
    display: "flex",
    flexDirection: "column",
    position: "absolute",
    top: "64px",
    right: "20px",
    background: "var(--bg-navy)",
   border: "1px solid var(--line)",
    borderRadius: "14px",
    padding: "20px",
    gap: "16px",
  };

  // active link on scroll
  useEffect(() => {
    function onScroll() {
      let current = "home";
      document.querySelectorAll("section[id]").forEach((sec) => {
        if (window.scrollY >= sec.offsetTop - 120) {
          current = sec.getAttribute("id");
        }
      });
      setActive(current);
    }
    window.addEventListener("scroll", onScroll);
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header>
      <nav>
        <div className="logo">
          <span>Saira Shafiq</span>
        </div>

                <ul
          className="nav-links"
          id="navLinks"
          style={menuOpen ? mobileMenuStyle : undefined}
        >
          {links.map(([id, label]) => (
            <li key={id}>
              <a
                href={`#${id}`}
                className={active === id ? "active" : ""}
                onClick={() => setMenuOpen(false)}
              >
                {label}
              </a>
            </li>
          ))}
        </ul>

        <a href="/My_CV/SairaShafiqCV.pdf" className="cv-btn">Download CV ↓</a>
        <ThemeToggle />

        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)}>
          ☰
        </button>
      </nav>
    </header>
  );
}

export default Navbar;