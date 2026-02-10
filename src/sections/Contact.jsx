import React, { useState } from "react";
import "../styles/Contact.css";

const Contact = () => {
  const [submitted, setSubmitted] = useState(false);

  const onSubmit = (e) => {
    e.preventDefault();

    const form = e.target;

    // Honeypot field check: if filled, block submit (likely bot)
    if (form.botcheck.value !== "") {
      // silently fail or do nothing
      return;
    }

    // Prepare form data to submit to FormSubmit endpoint
    const data = new FormData(form);

    fetch("https://formsubmit.co/ajax/ifsaa2310@gmail.com", {
      method: "POST",
      headers: { 
        Accept: "application/json"
      },
      body: data,
    })
      .then((res) => res.json())
      .then((json) => {
        if (json.success === "true") {
          setSubmitted(true);
          form.reset();
        } else {
          alert("Oops! Something went wrong. Try again.");
        }
      })
      .catch(() => alert("Oops! Something went wrong. Try again."));
  };

  return (
    <section id="contact" className="contact-section">
      <h2>Get In Touch</h2>
      <p>If you'd like to collaborate or have any questions, feel free to reach out!</p>

      {submitted && <p style={{ color: "limegreen", fontWeight: "bold" }}>Message sent successfully! 🙌</p>}

      <form className="contact-form" onSubmit={onSubmit} noValidate>
        {/* Honeypot field - hidden from users */}
        <input
          type="text"
          name="botcheck"
          style={{ display: "none" }}
          tabIndex="-1"
          autoComplete="off"
        />

        <input type="text" name="name" placeholder="Your Name" required autoComplete="name" />
        <input type="email" name="email" placeholder="Your Email" required autoComplete="email" />
        <textarea name="message" placeholder="Your Message" rows="5" required />
        <button type="submit">Send Message</button>
      </form>
    </section>
  );
};

export default Contact;
