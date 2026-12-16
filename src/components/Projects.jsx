const projects = [
  {
    title: "Wedding Hall Booking System",
    img: "/img/halls.png",
    alt: "Wedding Hall Booking System preview",
   desc: "My FYP — a wedding hall booking web app supporting customers, hall admins, and superadmins, with hall listings, bookings, and payments.",
   tag: "PHP & MySQL",
     live: "https://starlight-marquee.42web.io/starlightmarquee/",
    // isPrivate: true,
  },
    {
    title: "Maison & Style",
    img: "/img/maison-pic.png",
    alt: "Maison & Style interior design website preview",
    desc: "Full-stack interior design studio website built with the MERN stack. Projects load from MongoDB, the contact form saves messages, and a JWT-secured admin dashboard manages everything.",
    tag: "MERN Stack",
    live: "https://maison-style-omega.vercel.app/",
    github: "https://github.com/SairaShafiq/maison-style-mern",
  },
  {
    title: "Calculator App",
    img: "/calc-demo.gif",
    alt: "Calculator app demo",
    desc: "A simple calculator app built with HTML, CSS, and JavaScript.",
    tag: "Web Application",
   github: "https://github.com/SairaShafiq/codealpha_tasks/tree/main/task2-calculator",
  },
  {
    title: "Image Gallery",
    img: "/img/imagegallerypic.png",
    alt: "Image Gallery project screenshot",
    desc: "A responsive image gallery with category filters, a lightbox with next/prev navigation, and smooth hover animations.",
    tag: "Web Application",
    github: "https://github.com/SairaShafiq/codealpha_tasks/tree/main/task1-image-gallery",
  },
  {
    title: "Personal Portfolio",
    img: "/img/my-portfolio.png",
    alt: "Personal Portfolio screenshot",
    desc:"This site, built with React and Vite. It has a dark and light theme, a responsive layout, a contact form, and is deployed on Vercel.",
    tag: "React",
    live: "https://my-portfolio-xi-ten-66.vercel.app",
    github: "https://github.com/SairaShafiq/my-portfolio",
  },
];

function Projects() {
  return (
    <section className="section" id="projects">
      <div className="section-head reveal">
        <div className="divider">Projects</div>
        <h2>My <span className="accent">Projects</span></h2>
      </div>

      <div className="projects-grid reveal">
        {projects.map((p) => (
          <div className="project-card" key={p.title}>
            <div className="project-thumb">
              <img src={p.img} alt={p.alt} loading="lazy" />
            </div>
            <div className="project-body">
  <div className="project-title-row">
    <h3>{p.title}</h3>
    {p.isPrivate ? (
      <span
        className="tag"
        style={{ background: "transparent", border: "1px solid currentColor" }}
      >
        Private
      </span>
    ) : null}
  </div>
  <p>{p.desc}</p>
  <span className="tag">{p.tag}</span>
  
  {!p.isPrivate && (p.live || p.github) && (
    <div className="project-links">
      {p.live && (
        <a className="live" href={p.live} target="_blank" rel="noopener noreferrer">Live Demo ↗</a>
      )}
      {p.github && (
        <a href={p.github} target="_blank" rel="noopener noreferrer">GitHub</a>
      )}
    </div>
  )}
</div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Projects;