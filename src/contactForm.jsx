import { useState } from "react";

function ContactForm() {
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");

  function handleSubmit(e) {
    e.preventDefault();

    alert(`Thank you, ${name}! Your message: ${message} has been sent.`);

    setName("");
    setMessage("");
  }

  return (
    <div className="contact-container">
      <h2>Contact Me</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          className="form-control"
          placeholder="Your Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <textarea
          className="form-control"
          placeholder="Your Message"
          rows="4"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
        />

        <button type="submit" className="btn-accent">
          Send Message
        </button>
      </form>
    </div>
  );
}

export default ContactForm;
