// src/pages/Pets.js
import React, { useState, useEffect } from 'react';
import PetList from '../components/PetList';
import SearchBar from '../components/SearchBar';
import '../styles/pages/Pets.css';

const Pets = () => {
  const [pets, setPets] = useState([]);
  const [filteredPets, setFilteredPets] = useState([]);
  const [filters, setFilters] = useState({
    type: 'all',
    age: 'all',
    gender: 'all'
  });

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
      },
      {
        id: 7,
        name: "Milo",
        type: "Dog",
        breed: "Corgi",
        age: "2 years",
        gender: "Male",
        image: "https://images.unsplash.com/photo-1611003228941-98852ba62227?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80",
        featured: false
      },
      {
        id: 8,
        name: "Lily",
        type: "Cat",
        breed: "Bengal",
        age: "1 year",
        gender: "Female",
        image: "https://images.unsplash.com/photo-1561948955-570b270e7c36?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80",
        featured: false
      }
    ];

    setPets(mockPets);
    setFilteredPets(mockPets);
  }, []);

  const handleSearch = (searchTerm) => {
    if (!searchTerm) {
      applyFilters(pets);
      return;
    }
    
    const filtered = pets.filter(pet => 
      pet.breed.toLowerCase().includes(searchTerm.toLowerCase()) ||
      pet.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      pet.age.toLowerCase().includes(searchTerm.toLowerCase())
    );
    
    setFilteredPets(filtered);
  };

  const handleFilterChange = (filterType, value) => {
    const newFilters = { ...filters, [filterType]: value };
    setFilters(newFilters);
    applyFiltersWithNewValues(pets, newFilters);
  };

  const applyFiltersWithNewValues = (petsList, newFilters) => {
    let filtered = petsList;
    
    if (newFilters.type !== 'all') {
      filtered = filtered.filter(pet => pet.type.toLowerCase() === newFilters.type);
    }
    
    if (newFilters.age !== 'all') {
      filtered = filtered.filter(pet => {
        if (newFilters.age === 'puppy/kitten') return pet.age.includes('year') || pet.age.includes('months');
        if (newFilters.age === 'young') return pet.age.includes('1') || pet.age.includes('2');
        if (newFilters.age === 'adult') return pet.age.includes('3') || pet.age.includes('4');
        if (newFilters.age === 'senior') return parseInt(pet.age) >= 5;
        return true;
      });
    }
    
    if (newFilters.gender !== 'all') {
      filtered = filtered.filter(pet => pet.gender.toLowerCase() === newFilters.gender);
    }
    
    setFilteredPets(filtered);
  };

  const applyFilters = (petsList) => {
    applyFiltersWithNewValues(petsList, filters);
  };

  return (
    <div className="pets-page">
      {/* Hero Section */}
      <section className="pets-hero">
        <div className="container">
          <h1>Find Your Perfect Pet</h1>
          <p className="hero-subtitle">Browse all our adorable pets waiting for their forever homes</p>
        </div>
      </section>

      {/* Search and Filters */}
      <section className="pets-search">
        <div className="container">
          <SearchBar onSearch={handleSearch} />
          
          <div className="filters">
            <div className="filter-group">
              <label>Type</label>
              <select 
                value={filters.type} 
                onChange={(e) => handleFilterChange('type', e.target.value)}
              >
                <option value="all">All Pets</option>
                <option value="dog">Dogs</option>
                <option value="cat">Cats</option>
              </select>
            </div>
            
            <div className="filter-group">
              <label>Age</label>
              <select 
                value={filters.age} 
                onChange={(e) => handleFilterChange('age', e.target.value)}
              >
                <option value="all">Any Age</option>
                <option value="puppy/kitten">Puppy/Kitten (0-1 year)</option>
                <option value="young">Young (1-2 years)</option>
                <option value="adult">Adult (3-4 years)</option>
                <option value="senior">Senior (5+ years)</option>
              </select>
            </div>
            
            <div className="filter-group">
              <label>Gender</label>
              <select 
                value={filters.gender} 
                onChange={(e) => handleFilterChange('gender', e.target.value)}
              >
                <option value="all">Any Gender</option>
                <option value="male">Male</option>
                <option value="female">Female</option>
              </select>
            </div>
            
            <button 
              className="btn-secondary"
              onClick={() => {
                setFilters({
                  type: 'all',
                  age: 'all',
                  gender: 'all'
                });
                setFilteredPets(pets);
              }}
            >
              Clear Filters
            </button>
          </div>
        </div>
      </section>

      {/* Pets Listing */}
      <section className="pets-listing">
        <div className="container">
          <h2>Available Pets</h2>
          <p className="section-subtitle">{filteredPets.length} pets found</p>
          
          {filteredPets.length > 0 ? (
            <PetList pets={filteredPets} />
          ) : (
            <div className="no-results">
              <h3>No pets match your search criteria</h3>
              <p>Try adjusting your filters or search terms</p>
            </div>
          )}
        </div>
      </section>

      {/* Adoption Info */}
      <section className="adoption-info">
        <div className="container">
          <h2>Adoption Process</h2>
          <div className="info-cards">
            <div className="info-card">
              <h3>Step 1: Browse</h3>
              <p>Look through our available pets and find ones that match your lifestyle and preferences.</p>
            </div>
            <div className="info-card">
              <h3>Step 2: Apply</h3>
              <p>Fill out our adoption application form to start the process for your selected pet.</p>
            </div>
            <div className="info-card">
              <h3>Step 3: Meet</h3>
              <p>Schedule a meeting with the pet to ensure it's a good match for your family.</p>
            </div>
            <div className="info-card">
              <h3>Step 4: Adopt</h3>
              <p>Complete the adoption paperwork and bring your new family member home!</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Pets;