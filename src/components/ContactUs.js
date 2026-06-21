import React, { useState } from "react";

const ContactUs = () => {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // No backend endpoint wired up for this - it's just a local-state demo
    // of a controlled form. The proxy server only handles restaurant data.
    setSubmitted(true);
  };

  return (
    <div className="static-page">
      <h1>Contact Us</h1>
      <p>Have a question, feedback, or a restaurant you'd like to see added? Send us a note.</p>

      <div className="contact-layout">
        <form className="contact-form" onSubmit={handleSubmit}>
          <label>
            Name
            <input type="text" name="name" value={form.name} onChange={handleChange} required />
          </label>
          <label>
            Email
            <input type="email" name="email" value={form.email} onChange={handleChange} required />
          </label>
          <label>
            Message
            <textarea name="message" rows="5" value={form.message} onChange={handleChange} required />
          </label>
          <button type="submit" className="filter-btn">
            Send Message
          </button>
          {submitted && (
            <p className="form-success">
              Thanks{form.name ? `, ${form.name}` : ""}! We'll get back to you soon.
            </p>
          )}
        </form>

        <div className="contact-info">
          <h3>Reach us directly</h3>
          <p>📍 Bangalore, India</p>
          <p>📧 hello@namastefoods.example</p>
          <p>📞 +91 98765 43210</p>
        </div>
      </div>
    </div>
  );
};

export default ContactUs;
