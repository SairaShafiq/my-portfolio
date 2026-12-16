import { useState, useEffect } from "react";
function Hero() {
      const [text, setText] = useState("");

  useEffect(() => {
    const roles = ["Computer Science Graduate", "Full Stack Web Developer", "MERN Stack Developer"];
    let r = 0, c = 0, deleting = false, timer;

    function typeLoop() {
      const word = roles[r];
      if (!deleting) {
        setText(word.slice(0, c + 1));
        c++;
        if (c === word.length) {
          deleting = true;
          timer = setTimeout(typeLoop, 1400);
          return;
        }
      } else {
        setText(word.slice(0, c - 1));
        c--;
        if (c === 0) {
          deleting = false;
          r = (r + 1) % roles.length;
        }
      }
      timer = setTimeout(typeLoop, deleting ? 45 : 90);
    }

    typeLoop();
    return () => clearTimeout(timer);
  }, []);
  return (
    <section className="hero" id="home">
      <div>
        <div className="eyebrow">Hi, I'm</div>
        <h1>Saira <span className="accent">Shafiq</span></h1>
        <div className="role">
          <span id="roleText">{text}</span>
          <span className="cursor"></span>
        </div>
        <p className="bio">
          CS graduate building full-stack web apps with React, Node.js, and MongoDB. My FYP, Starlight Marquee, handles bookings across three user roles: customers, hall admins, and superadmins.
        </p>

        <div className="socials">
          <a href="https://github.com/SairaShafiq" aria-label="GitHub">GH</a>
          <a href="https://www.linkedin.com/in/saira-shafiq-8699ab41a" aria-label="LinkedIn">in</a>
          <a href="mailto:sairashafiq624@gmail.com" aria-label="Email">@</a>
        </div>

        <div className="hero-ctas">
          <a href="#projects" className="btn-primary">View My Work →</a>
          <a href="#contact" className="btn-outline">Contact Me</a>
        </div>
      </div>

      <div className="hero-photo">
        <div className="photo-ring">
          <div className="photo-inner">
            <img src="/img/profilepic.jpg" alt="Saira Shafiq" />
          </div>
        </div>
        <div className="floating-card tag1">&lt;/&gt; Code</div>
        <div className="floating-card tag2">♥ Turning ideas into real solutions</div>
      </div>
    </section>
  );
}

export default Hero;