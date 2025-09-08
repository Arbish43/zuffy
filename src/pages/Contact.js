// src/pages/Contact.js
import React, { useState } from 'react';
import '../styles/pages/Contact.css';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // In a real app, you would handle form submission here
    console.log('Form submitted:', formData);
    alert('Thank you for your message! We will get back to you soon.');
    setFormData({
      name: '',
      email: '',
      subject: '',
      message: ''
    });
  };

  return (
    <div className="contact-page">
      {/* Hero Section */}
      <section className="contact-hero">
        <div className="container">
          <h1>Get in Touch</h1>
          <p className="hero-subtitle">We'd love to hear from you! Reach out with any questions.</p>
        </div>
      </section>

      {/* Contact Content */}
      <section className="contact-content">
        <div className="container">
          <div className="contact-grid">
            <div className="contact-info">
              <h2>Contact Information</h2>
              <p>Feel free to reach out to us through any of the following methods:</p>
              
              <div className="contact-method">
                <div className="contact-icon">
                  <i className="fas fa-map-marker-alt"></i>
                </div>
                <div className="contact-details">
                  <h3>Address</h3>
                  <p>123 Pet Lane, Animal City, AC 12345</p>
                </div>
              </div>
              
              <div className="contact-method">
                <div className="contact-icon">
                  <i className="fas fa-phone"></i>
                </div>
                <div className="contact-details">
                  <h3>Phone</h3>
                  <p>(555) 123-4567</p>
                </div>
              </div>
              
              <div className="contact-method">
                <div className="contact-icon">
                  <i className="fas fa-envelope"></i>
                </div>
                <div className="contact-details">
                  <h3>Email</h3>
                  <p>info@pawfriends.com</p>
                </div>
              </div>
              
              <div className="contact-method">
                <div className="contact-icon">
                  <i className="fas fa-clock"></i>
                </div>
                <div className="contact-details">
                  <h3>Hours</h3>
                  <p>Monday-Friday: 9am-6pm</p>
                  <p>Saturday: 10am-4pm</p>
                  <p>Sunday: Closed</p>
                </div>
              </div>
            </div>
            
            <div className="contact-form">
              <h2>Send Us a Message</h2>
              <form onSubmit={handleSubmit}>
                <div className="form-group">
                  <label htmlFor="name">Your Name</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                  />
                </div>
                
                <div className="form-group">
                  <label htmlFor="email">Your Email</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                </div>
                
                <div className="form-group">
                  <label htmlFor="subject">Subject</label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                  />
                </div>
                
                <div className="form-group">
                  <label htmlFor="message">Your Message</label>
                  <textarea
                    id="message"
                    name="message"
                    rows="5"
                    value={formData.message}
                    onChange={handleChange}
                    required
                  ></textarea>
                </div>
                
                <button type="submit" className="btn-primary btn-large">Send Message</button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="map-section">
        <div className="container">
          <h2>Visit Our Location</h2>
          <div className="map-placeholder">
            <div className="map-content">
              <i className="fas fa-map-marked-alt"></i>
              <h3>Interactive Map Would Appear Here</h3>
              <p>In a real application, this would display a Google Maps or similar embed.</p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="faq-section">
        <div className="container">
          <h2>Frequently Asked Questions</h2>
          <div className="faq-grid">
            <div className="faq-item">
              <h3>What are your adoption fees?</h3>
              <p>Our adoption fees vary based on the pet's age, species, and any medical care they've received. Generally, fees range from $50-$300, which helps cover vaccinations, spay/neuter surgery, and other care.</p>
            </div>
            
            <div className="faq-item">
              <h3>How long does the adoption process take?</h3>
              <p>The adoption process typically takes 3-7 days from application to bringing your pet home. This includes application review, meet-and-greet, and finalizing paperwork.</p>
            </div>
            
            <div className="faq-item">
              <h3>Can I return a pet if it doesn't work out?</h3>
              <p>Yes, we have a return policy within 30 days of adoption. We understand that sometimes adoptions don't work out as planned, and we'll help find a better match for your family.</p>
            </div>
            
            <div className="faq-item">
              <h3>Do you offer adoption counseling?</h3>
              <p>Yes, our adoption counselors are available to help you choose the right pet for your lifestyle and provide guidance on the transition process.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;