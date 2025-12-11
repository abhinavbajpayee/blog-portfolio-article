import React from "react";

export default function Contact() {
  return (
    <div>
      <h2>Contact</h2>

      <form className="contact-form">
        <input type="text" placeholder="Your name" />
        <input type="email" placeholder="Your email" />
        <textarea placeholder="Message"></textarea>
        
        <button type="submit" className="contact-btn">
          Send Message
        </button>
      </form>
    </div>
  );
}
