// src/pages/SuccessStories.js
import React from 'react';
import '../styles/pages/SuccessStories.css';

const SuccessStories = () => {
  const stories = [
    {
      id: 1,
      title: "Max found his forever family",
      content: "We adopted Max six months ago and he's brought so much joy to our family. The process was smooth and the staff were incredibly helpful.",
      author: "The Johnson Family",
      image: "https://images.unsplash.com/photo-1583337130417-3346a1be7dee?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80",
      pet: "Golden Retriever"
    },
    {
      id: 2,
      title: "Luna's perfect match",
      content: "As a first-time cat owner, I was nervous about adoption. But Luna has been the perfect companion and the adoption counselors prepared me well.",
      author: "Sarah Miller",
      image: "https://images.unsplash.com/photo-1542995470-870e12e7e14f?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80",
      pet: "Siamese Cat"
    },
    {
      id: 3,
      title: "From shelter to service dog",
      content: "We adopted Rocky with the intention of training him as a service dog for our son with autism. He's exceeded all our expectations!",
      author: "The Garcia Family",
      image: "https://images.unsplash.com/photo-1554692918-08fa0fdc9db3?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80",
      pet: "Bulldog"
    },
    {
      id: 4,
      title: "Senior pet, renewed life",
      content: "At 10 years old, most people overlooked Bella. But we saw her gentle soul and gave her a home. She's been the sweetest companion.",
      author: "James Wilson",
      image: "https://images.unsplash.com/photo-1573865526739-10659fec78a5?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80",
      pet: "Maine Coon Cat"
    }
  ];

  return (
    <div className="success-stories-page">
      <section className="stories-hero">
        <div className="container">
          <h1>Happy Tails</h1>
          <p className="hero-subtitle">Real stories of pets who found their forever homes</p>
        </div>
      </section>

      <section className="featured-stories">
        <div className="container">
          <div className="stories-grid">
            {stories.map(story => (
              <div key={story.id} className="story-card">
                <div className="story-image">
                  <img src={story.image} alt={story.title} />
                  <div className="pet-type">{story.pet}</div>
                </div>
                <div className="story-content">
                  <h3>{story.title}</h3>
                  <p>{story.content}</p>
                  <span className="story-author">- {story.author}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="share-story">
        <div className="container">
          <div className="share-content">
            <h2>Share Your Story</h2>
            <p>Have you adopted a pet from us? We'd love to hear about your experience and share your story to inspire others.</p>
            <button className="btn-primary">Share Your Success Story</button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default SuccessStories;