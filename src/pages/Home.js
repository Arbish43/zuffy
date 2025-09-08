// src/pages/Home.js
import React, { useState, useEffect } from 'react';
import PetList from '../components/PetList';
import SearchBar from '../components/SearchBar';
import '../styles/pages/Home.css';
import { useNavigate } from 'react-router-dom';

const Home = () => {
  const navigate = useNavigate(); // moved inside the component
  const [pets, setPets] = useState([]);
  const [filteredPets, setFilteredPets] = useState([]);

  // Mock data - in a real app, this would come from an API
  useEffect(() => {
    const mockPets = [
      {
        id: 1,
        name: "Max",
        type: "Dog",
        breed: "Golden Retriever",
        age: "2 years",
        gender: "Male",
        image: "https://images.unsplash.com/photo-1543466835-00a7907e9de1?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80",
        featured: true
      },
      {
        id: 2,
        name: "Luna",
        type: "Cat",
        breed: "Siamese",
        age: "1.5 years",
        gender: "Female",
        image: "https://images.unsplash.com/photo-1533738363-b7f9aef128ce?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80",
        featured: true
      },
      {
        id: 3,
        name: "Rocky",
        type: "Dog",
        breed: "Bulldog",
        age: "3 years",
        gender: "Male",
        image: "https://images.unsplash.com/photo-1525253013412-55c1a69a5738?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80",
        featured: false
      },
      {
        id: 4,
        name: "Bella",
        type: "Cat",
        breed: "Maine Coon",
        age: "4 years",
        gender: "Female",
        image: "https://images.unsplash.com/photo-1573865526739-10659fec78a5?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80",
        featured: false
      },
      {
        id: 5,
        name: "Charlie",
        type: "Dog",
        breed: "Beagle",
        age: "1 year",
        gender: "Male",
        image: "https://images.unsplash.com/photo-1554692918-08fa0fdc9db3?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80",
        featured: true
      },
      {
        id: 6,
        name: "Daisy",
        type: "Cat",
        breed: "Persian",
        age: "2 years",
        gender: "Female",
        image: "https://images.unsplash.com/photo-1592194996308-7b43878e84a6?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80",
        featured: false
      }
    ];

    setPets(mockPets);
    setFilteredPets(mockPets);
  }, []);

  const handleSearch = (searchTerm) => {
    if (!searchTerm) {
      setFilteredPets(pets);
      return;
    }

    const filtered = pets.filter(pet => 
      pet.breed.toLowerCase().includes(searchTerm.toLowerCase()) ||
      pet.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      pet.age.toLowerCase().includes(searchTerm.toLowerCase())
    );

    setFilteredPets(filtered);
  };

  const handleAdoptClick = () => {
    navigate("/contact");
  };

  const handleViewAllPets = () => {
    navigate("/pets"); // navigate to a pets listing page (create this route)
  };

  const handleLearnMore = () => {
    document.getElementById('process').scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="home">
      {/* Hero Section */}
      <section id="home" className="hero">
        <div className="hero-content">
          <h1>Find Your New Best Friend</h1>
          <p>Thousands of pets are looking for their forever homes. Could you be the one they're waiting for?</p>
          <div className="hero-buttons">
            <button className="btn-primary btn-large" onClick={handleAdoptClick}>Adopt a Pet</button>
            <button className="btn-secondary btn-large" onClick={handleLearnMore}>Learn More</button>
          </div>
        </div>
        <div className="hero-image">
          <img src="https://images.unsplash.com/photo-1450778869180-41d0601e046e?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80" alt="Happy dog and cat together" />
        </div>
      </section>

      {/* Search Section */}
      <section className="search-section">
        <div className="container">
          <h2>Find Your Perfect Pet</h2>
          <p className="section-subtitle">Search through our database of adorable pets waiting for a home</p>
          <SearchBar onSearch={handleSearch} />
        </div>
      </section>

      {/* Featured Pets */}
      <section id="adopt" className="featured-pets">
        <div className="container">
          <h2>Pets Looking for Homes</h2>
          <p className="section-subtitle">These adorable friends are waiting to meet you</p>
          <PetList pets={filteredPets} />
          <div className="center-button">
            <button className="btn-secondary" onClick={handleViewAllPets}>View All Pets</button>
          </div>
        </div>
      </section>

      {/* Adoption Process */}
      <section id="process" className="adoption-process">
        <div className="container">
          <h2>How Adoption Works</h2>
          <p className="section-subtitle">Our simple process to help you find the perfect pet</p>
          <div className="process-steps">
            <div className="step">
              <div className="step-number">1</div>
              <h3>Browse Pets</h3>
              <p>Look through our available pets and find ones that match your lifestyle.</p>
            </div>
            <div className="step">
              <div className="step-number">2</div>
              <h3>Meet & Greet</h3>
              <p>Schedule a visit to meet your potential new family member.</p>
            </div>
            <div className="step">
              <div className="step-number">3</div>
              <h3>Application</h3>
              <p>Fill out our adoption application to start the process.</p>
            </div>
            <div className="step">
              <div className="step-number">4</div>
              <h3>Bring Home</h3>
              <p>Finalize the adoption and bring your new friend home!</p>
            </div>
          </div>
        </div>
      </section>

      {/* Success Stories */}
      <section id="success" className="success-stories">
        <div className="container">
          <h2>Happy Tails</h2>
          <p className="section-subtitle">Read stories of pets who found their forever homes</p>
          <div className="stories-grid">
            <div className="story-card">
              <div className="story-image">
                <img src="https://images.unsplash.com/photo-1583337130417-3346a1be7dee?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80" alt="Happy dog with family" />
              </div>
              <div className="story-content">
                <h3>Max found his forever family</h3>
                <p>"We adopted Max six months ago and he's brought so much joy to our family. The process was smooth and the staff were incredibly helpful."</p>
                <span>- The Johnson Family</span>
              </div>
            </div>
            <div className="story-card">
              <div className="story-image">
                <img src="https://images.unsplash.com/photo-1542995470-870e12e7e14f?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80" alt="Happy cat with owner" />
              </div>
              <div className="story-content">
                <h3>Luna's perfect match</h3>
                <p>"As a first-time cat owner, I was nervous about adoption. But Luna has been the perfect companion and the adoption counselors prepared me well."</p>
                <span>- Sarah Miller</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="container">
          <div className="cta-content">
            <h2>Ready to Make a Difference?</h2>
            <p>Join thousands of families who have found their perfect pet through our adoption program.</p>
            <button className="btn-primary btn-large" onClick={handleAdoptClick}>Start Your Adoption Journey</button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
