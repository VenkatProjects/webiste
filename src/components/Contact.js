import React, { useState } from 'react';

const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prevState => ({
      ...prevState,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Message from ${formData.name}: ${formData.message}`);
  };

  return (
  <section className="contact-section">
    <div className="contact-container">
      {/* Left side - Form */}
      <div className="form-container">
        <h2>Get in touch</h2>
        <p>We'd love to hear from you!</p>
        <form onSubmit={handleSubmit}>
          <label htmlFor="name">Name *</label>
          <input 
            type="text" 
            name="name" 
            placeholder="Your Name" 
            value={formData.name} 
            onChange={handleChange} 
          />
          <label htmlFor="email">Email address *</label>
          <input 
            type="email" 
            name="email" 
            placeholder="Your Email" 
            value={formData.email} 
            onChange={handleChange} 
          />
          <label htmlFor="mobilenumber">Phone number *</label>
          <input 
            type="text" 
            name="mobilenumber" 
            placeholder="Your Phone Number" 
            value={formData.mobilenumber} 
            onChange={handleChange} 
          />
          <label htmlFor="message">Message *</label>
          <textarea 
            name="message" 
            placeholder="Your Message" 
            value={formData.message} 
            onChange={handleChange} 
          />
          
          {/* Checkbox for consent */}
          <div className="checkbox-container">
            <input 
              type="checkbox" 
              id="consent" 
              name="consent" 
              checked={formData.consent}
              onChange={handleChange} 
            />
            <label htmlFor="consent">
              I allow this website to store my submission so they can respond to my inquiry.
            </label>
          </div>

          <button type="submit">Submit</button>
        </form>
      </div>

      {/* Right side - Information */}
      <div className="info-container">
        <h3>Our Hours</h3>
        <p>Mon - Fri: 9:00 AM - 6:00 PM</p>
        <p>Sat: 10:00 AM - 4:00 PM</p>
        <p>Sun: Closed</p>

        <h3>Location</h3>
        <p>123 Business St, Suite 101, City, Country</p>

        <h3>Contact</h3>
        <p>Phone: +123-456-7890</p>
        <p>Email: contact@business.com</p>
      </div>
    </div>
  </section>
);
};

export default Contact;