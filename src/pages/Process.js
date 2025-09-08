// src/pages/Process.js
import React from 'react';
import '../styles/pages/Process.css';

const Process = () => {
  return (
    <div className="process-page">
      <section className="process-hero">
        <div className="container">
          <h1>Our Adoption Process</h1>
          <p className="hero-subtitle">A step-by-step guide to bringing your new friend home</p>
        </div>
      </section>

      <section className="process-steps-detailed">
        <div className="container">
          <div className="process-step">
            <div className="step-content">
              <div className="step-number">1</div>
              <h2>Browse Available Pets</h2>
              <p>Explore our database of adorable pets looking for their forever homes. Use our filters to find pets that match your lifestyle and preferences.</p>
            </div>
            <div className="step-image">
              <img src="https://images.unsplash.com/photo-1543466835-00a7907e9de1?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80" alt="Browse pets" />
            </div>
          </div>

          <div className="process-step reverse">
            <div className="step-content">
              <div className="step-number">2</div>
              <h2>Submit Application</h2>
              <p>Fill out our adoption application form. This helps us understand your home environment and ensure the best match for both you and the pet.</p>
            </div>
            <div className="step-image">
              <img src="https://images.unsplash.com/photo-1589652717521-10c0d092dea9?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80" alt="Submit application" />
            </div>
          </div>

          <div className="process-step">
            <div className="step-content">
              <div className="step-number">3</div>
              <h2>Meet & Greet</h2>
              <p>Schedule a meeting with your potential new family member. This is a chance to interact with the pet and see if there's a connection.</p>
            </div>
            <div className="step-image">
              <img src="https://images.unsplash.com/photo-1568640347027-a6165c275f24?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80" alt="Meet and greet" />
            </div>
          </div>

          <div className="process-step reverse">
            <div className="step-content">
              <div className="step-number">4</div>
              <h2>Home Visit</h2>
              <p>We conduct a brief home visit to ensure your environment is safe and suitable for your new pet. This is not an inspection, but a helpful consultation.</p>
            </div>
            <div className="step-image">
              <img src="https://images.unsplash.com/photo-1583337130417-3346a1be7dee?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80" alt="Home visit" />
            </div>
          </div>

          <div className="process-step">
            <div className="step-content">
              <div className="step-number">5</div>
              <h2>Finalize Adoption</h2>
              <p>Complete the adoption paperwork, pay the adoption fee, and bring your new family member home! We'll provide you with all the necessary information for a smooth transition.</p>
            </div>
            <div className="step-image">
              <img src="https://images.unsplash.com/photo-1548199973-03cce0bbc87b?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80" alt="Finalize adoption" />
            </div>
          </div>
        </div>
      </section>

      <section className="process-faq">
        <div className="container">
          <h2>Frequently Asked Questions</h2>
          <div className="faq-grid">
            <div className="faq-item">
              <h3>How long does the process take?</h3>
              <p>The entire process typically takes 1-2 weeks, depending on availability for meetings and home visits.</p>
            </div>
            <div className="faq-item">
              <h3>What are the adoption fees?</h3>
              <p>Adoption fees range from $50-$300, which helps cover vaccinations, spay/neuter surgery, and other medical care.</p>
            </div>
            <div className="faq-item">
              <h3>Can I adopt if I rent my home?</h3>
              <p>Yes, but we require written permission from your landlord and proof that pets are allowed in your rental.</p>
            </div>
            <div className="faq-item">
              <h3>What if the adoption doesn't work out?</h3>
              <p>We offer a 30-day trial period. If for any reason the adoption isn't working, we'll help find a better match.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Process;