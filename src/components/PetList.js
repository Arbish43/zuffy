// src/components/PetList.js
import React from 'react';
import PetCard from './PetCard';
import '../styles/components/PetList.css';

const PetList = ({ pets }) => {
  return (
    <div className="pets-grid">
      {pets.map(pet => (
        <PetCard key={pet.id} pet={pet} />
      ))}
    </div>
  );
};

export default PetList;