// src/pages/About.js
import React from 'react';
import '../styles/pages/About.css';

const About = () => {
  return (
    <div className="about-page">
      {/* Hero Section */}
      <section className="about-hero">
        <div className="container">
          <h1>About PawFriends</h1>
          <p className="hero-subtitle">Our mission is to connect loving homes with pets in need</p>
        </div>
      </section>

      {/* Our Story */}
      <section className="our-story">
        <div className="container">
          <div className="story-content">
            <div className="story-text">
              <h2>Our Story</h2>
              <p>PawFriends was founded in 2010 with a simple mission: to reduce the number of homeless pets through adoption, education, and community outreach.</p>
              <p>What started as a small grassroots effort has grown into a comprehensive adoption organization that has placed over 10,000 pets in loving homes.</p>
              <p>We believe every pet deserves a second chance at happiness, and we work tirelessly to make that happen through our network of foster homes, volunteers, and partner veterinarians.</p>
            </div>
            <div className="story-image">
              <img src="https://images.unsplash.com/photo-1450778869180-41d0601e046e?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80" alt="Our story" />
            </div>
          </div>
        </div>
      </section>

      {/* Our Team */}
      <section className="our-team">
        <div className="container">
          <h2>Our Team</h2>
          <p className="section-subtitle">The passionate people behind PawFriends</p>
          <div className="team-grid">
            <div className="team-member">
              <div className="member-image">
                <img src="https://images.unsplash.com/photo-1560250097-0b93528c311a?ixlib=rb-1.2.1&auto=format&fit=crop&w=400&q=80" alt="Team member" />
              </div>
              <h3>Sarah Johnson</h3>
              <p className="member-role">Founder & Director</p>
              <p>With over 15 years of experience in animal welfare, Sarah leads our organization with passion and dedication.</p>
            </div>
            <div className="team-member">
              <div className="member-image">
                <img src="https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?ixlib=rb-1.2.1&auto=format&fit=crop&w=400&q=80" alt="Team member" />
              </div>
              <h3>Michael Chen</h3>
              <p className="member-role">Adoption Coordinator</p>
              <p>Michael ensures that every adoption is a perfect match between pets and their new families.</p>
            </div>
            <div className="team-member">
              <div className="member-image">
                <img src="https://images.unsplash.com/photo-1489424731084-a5d8b219a5bb?ixlib=rb-1.2.1&auto=format&fit=crop&w=400&q=80" alt="Team member" />
              </div>
              <h3>Emily Rodriguez</h3>
              <p className="member-role">Veterinary Care</p>
              <p>Emily oversees the health and wellness of all pets in our care before they go to their forever homes.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Statistics */}
      <section className="statistics">
        <div className="container">
          <h2>Our Impact</h2>
          <p className="section-subtitle">The difference we've made together</p>
          <div className="stats-grid">
            <div className="stat-item">
              <div className="stat-number">10,000+</div>
              <div className="stat-label">Pets Adopted</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">500+</div>
              <div className="stat-label">Volunteers</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">98%</div>
              <div className="stat-label">Success Rate</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">15</div>
              <div className="stat-label">Community Partners</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="about-cta">
        <div className="container">
          <div className="cta-content">
            <h2>Join Our Mission</h2>
            <p>Whether you want to adopt, volunteer, or donate, you can be part of the solution for homeless pets.</p>
            <div className="cta-buttons">
              <button className="btn-primary btn-large">Volunteer</button>
              <button className="btn-secondary btn-large">Donate</button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;