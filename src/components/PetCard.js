// src/components/PetCard.js
import React from 'react';
import '../styles/components/PetCard.css';
const PetCard = ({ pet }) => {
  return (
    <div className="pet-card">
      <div className="pet-image">
        <img src={pet.image} alt={pet.name} />
        <div className="pet-type">{pet.type}</div>
      </div>
      <div className="pet-info">
        <h3>{pet.name}</h3>
        <p>{pet.breed} • {pet.age} • {pet.gender}</p>
        <button className="btn-primary">Meet {pet.name}</button>
      </div>
    </div>
  );
};

export default PetCard;