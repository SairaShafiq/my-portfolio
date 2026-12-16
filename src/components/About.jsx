function About() {
  return (
    <section className="section" id="about">
      <div className="section-head reveal">
        <div className="divider">About</div>
        <h2>Get to <span className="accent">Know Me</span></h2>
      </div>

      <div className="about-grid reveal">
        <div className="about-photo">
          <img src="/img/Aboutpic.png" alt="Saira Shafiq" />
        </div>

        <div className="about-text">
          <p>I'm a Computer Science graduate based in Pakistan, recently graduated with a BS in Computer Science (CGPA 3.89). My Final Year Project, Starlight Marquee, is a wedding hall booking platform with roles for customers, hall admins, and superadmins.</p>
          <p>I enjoy building clean, responsive interfaces and I'm steadily strengthening my backend skills alongside frontend work. I like learning by building — every project teaches me something I couldn't have picked up from a tutorial alone.</p>

          <div className="about-stats">
            <div className="stat"><div className="num">5+</div><div className="label">Projects Built</div></div>
            <div className="stat"><div className="num">BSCS</div><div className="label">Graduate</div></div>
            <div className="stat"><div className="num">3.89</div><div className="label">CGPA</div></div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;