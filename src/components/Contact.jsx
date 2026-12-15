import { useState } from "react";

function Contact() {
  const [status, setStatus] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();
    const form = e.target;
    setStatus("sending");
    try {
      const res = await fetch("https://formspree.io/f/xvkoogkw", {
        method: "POST",
        body: new FormData(form),
        headers: { Accept: "application/json" },
      });
      if (res.ok) {
        setStatus("sent");
        form.reset();
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  }

  return (
    <section className="section" id="contact">
      <div className="section-head reveal">
        <div className="divider">Contact</div>
        <h2>Let's <span className="accent">Connect</span></h2>
      </div>

      <div className="contact-wrap reveal">
        <div className="contact-info">
          <h3>Say hello</h3>
          <p>Have a project in mind or just want to connect? My inbox is open.</p>
          <div className="contact-detail"><span className="ico">@</span> sairashafiq624@gmail.com</div>
          <div className="contact-detail"><span className="ico">📍</span> Pakistan</div>
          <div className="contact-detail"><span className="ico">in</span> linkedin.com/in/saira-shafiq-8699ab41a</div>
          <div className="contact-detail"><span className="ico">GH</span> github.com/SairaShafiq</div>
        </div>

        <form onSubmit={handleSubmit}>
          <input type="text" name="name" placeholder="Your Name" required />
          <input type="email" name="email" placeholder="Your Email" required />
          <textarea rows="4" name="message" placeholder="Your Message" required></textarea>
          <button type="submit" disabled={status === "sending"}>
            {status === "sending" ? "Sending..." : "Send Message"}
          </button>
          {status === "sent" && <p>Thanks! Your message has been sent.</p>}
          {status === "error" && <p>Something went wrong. Please try again.</p>}
        </form>
      </div>
    </section>
  );
}

export default Contact;