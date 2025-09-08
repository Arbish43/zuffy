// src/pages/UserDashboard.js
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import '../styles/pages/Dashboard.css';

const UserDashboard = () => {
  const [activeTab, setActiveTab] = useState('overview');
  const [userData, setUserData] = useState({
    name: 'John Doe',
    email: 'john@example.com',
    phone: '(555) 123-4567',
    address: '123 Main St, City, State 12345',
    membership: 'Standard Member',
    joinDate: 'January 15, 2023'
  });
  
  const [adoptionApplications, setAdoptionApplications] = useState([
    {
      id: 1,
      petName: 'Max',
      petType: 'Golden Retriever',
      status: 'Approved',
      date: '2023-03-15',
      nextSteps: 'Schedule pickup'
    },
    {
      id: 2,
      petName: 'Luna',
      petType: 'Siamese Cat',
      status: 'Under Review',
      date: '2023-04-20',
      nextSteps: 'Home visit scheduled'
    },
    {
      id: 3,
      petName: 'Rocky',
      petType: 'Bulldog',
      status: 'Rejected',
      date: '2023-02-10',
      nextSteps: 'Apply for another pet'
    }
  ]);
  
  const [favoritePets, setFavoritePets] = useState([
    {
      id: 1,
      name: 'Charlie',
      type: 'Beagle',
      image: 'https://images.unsplash.com/photo-1554692918-08fa0fdc9db3?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80',
      status: 'Available'
    },
    {
      id: 2,
      name: 'Bella',
      type: 'Maine Coon',
      image: 'https://images.unsplash.com/photo-1573865526739-10659fec78a5?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80',
      status: 'Available'
    }
  ]);

  // Simulate loading data
  useEffect(() => {
    // In a real app, you would fetch user data from an API
    const timer = setTimeout(() => {
      // Mock data already set in state
    }, 1000);
    
    return () => clearTimeout(timer);
  }, []);

  const handleTabChange = (tab) => {
    setActiveTab(tab);
  };

  const renderTabContent = () => {
    switch(activeTab) {
      case 'overview':
        return (
          <div className="tab-content">
            <div className="dashboard-cards">
              <div className="dashboard-card">
                <h3>Adoption Applications</h3>
                <div className="card-value">{adoptionApplications.length}</div>
                <p>Total applications submitted</p>
              </div>
              
              <div className="dashboard-card">
                <h3>Approved Applications</h3>
                <div className="card-value">
                  {adoptionApplications.filter(app => app.status === 'Approved').length}
                </div>
                <p>Successful adoptions</p>
              </div>
              
              <div className="dashboard-card">
                <h3>Favorite Pets</h3>
                <div className="card-value">{favoritePets.length}</div>
                <p>Pets you're interested in</p>
              </div>
            </div>
            
            <div className="recent-activities">
              <h3>Recent Activities</h3>
              <div className="activity-list">
                <div className="activity-item">
                  <div className="activity-icon">📋</div>
                  <div className="activity-content">
                    <p>You submitted an application for <strong>Luna</strong></p>
                    <span className="activity-time">2 days ago</span>
                  </div>
                </div>
                
                <div className="activity-item">
                  <div className="activity-icon">✅</div>
                  <div className="activity-content">
                    <p>Your application for <strong>Max</strong> was approved</p>
                    <span className="activity-time">1 week ago</span>
                  </div>
                </div>
                
                <div className="activity-item">
                  <div className="activity-icon">❤️</div>
                  <div className="activity-content">
                    <p>You added <strong>Bella</strong> to your favorites</p>
                    <span className="activity-time">2 weeks ago</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );
      
      case 'applications':
        return (
          <div className="tab-content">
            <h2>Your Adoption Applications</h2>
            
            <div className="applications-list">
              {adoptionApplications.map(application => (
                <div key={application.id} className="application-card">
                  <div className="application-info">
                    <h4>{application.petName} - {application.petType}</h4>
                    <div className={`status-badge ${application.status.toLowerCase()}`}>
                      {application.status}
                    </div>
                    <p>Applied on: {application.date}</p>
                    <p>Next steps: {application.nextSteps}</p>
                  </div>
                  
                  <div className="application-actions">
                    {application.status === 'Under Review' && (
                      <button className="btn-secondary">Update Application</button>
                    )}
                    {application.status === 'Approved' && (
                      <button className="btn-primary">Schedule Pickup</button>
                    )}
                    {application.status === 'Rejected' && (
                      <Link to="/pets" className="btn-primary">Find Another Pet</Link>
                    )}
                  </div>
                </div>
              ))}
            </div>
            
            <div className="dashboard-cta">
              <p>Ready to adopt another furry friend?</p>
              <Link to="/pets" className="btn-primary">Browse Available Pets</Link>
            </div>
          </div>
        );
      
      case 'favorites':
        return (
          <div className="tab-content">
            <h2>Your Favorite Pets</h2>
            
            {favoritePets.length > 0 ? (
              <div className="favorites-grid">
                {favoritePets.map(pet => (
                  <div key={pet.id} className="favorite-card">
                    <div className="favorite-image">
                      <img src={pet.image} alt={pet.name} />
                    </div>
                    
                    <div className="favorite-info">
                      <h4>{pet.name}</h4>
                      <p>{pet.type}</p>
                      <div className={`pet-status ${pet.status.toLowerCase()}`}>
                        {pet.status}
                      </div>
                    </div>
                    
                    <div className="favorite-actions">
                      <button className="btn-primary">Apply for Adoption</button>
                      <button className="btn-secondary">Remove</button>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="empty-state">
                <div className="empty-icon">❤️</div>
                <h3>No favorites yet</h3>
                <p>Start browsing pets and add your favorites to keep track of them</p>
                <Link to="/pets" className="btn-primary">Browse Pets</Link>
              </div>
            )}
          </div>
        );
      
      case 'profile':
        return (
          <div className="tab-content">
            <h2>Your Profile</h2>
            
            <div className="profile-form">
              <div className="form-row">
                <div className="form-group">
                  <label>Full Name</label>
                  <input 
                    type="text" 
                    value={userData.name}
                    onChange={(e) => setUserData({...userData, name: e.target.value})}
                  />
                </div>
                
                <div className="form-group">
                  <label>Email Address</label>
                  <input 
                    type="email" 
                    value={userData.email}
                    onChange={(e) => setUserData({...userData, email: e.target.value})}
                  />
                </div>
              </div>
              
              <div className="form-row">
                <div className="form-group">
                  <label>Phone Number</label>
                  <input 
                    type="tel" 
                    value={userData.phone}
                    onChange={(e) => setUserData({...userData, phone: e.target.value})}
                  />
                </div>
                
                <div className="form-group">
                  <label>Membership Level</label>
                  <input 
                    type="text" 
                    value={userData.membership}
                    disabled
                  />
                </div>
              </div>
              
              <div className="form-group">
                <label>Address</label>
                <textarea 
                  value={userData.address}
                  onChange={(e) => setUserData({...userData, address: e.target.value})}
                  rows="3"
                />
              </div>
              
              <div className="form-actions">
                <button className="btn-primary">Save Changes</button>
                <button className="btn-secondary">Cancel</button>
              </div>
            </div>
          </div>
        );
      
      default:
        return <div className="tab-content">Select a tab</div>;
    }
  };

  return (
    <div className="dashboard-page">
      <div className="dashboard-container">
        <div className="dashboard-header">
          <h1>Welcome back, {userData.name}</h1>
          <p>Here's what's happening with your pet adoption journey</p>
        </div>
        
        <div className="dashboard-content">
          <div className="dashboard-sidebar">
            <div className="user-profile">
              <div className="user-avatar">
                {userData.name.charAt(0)}
              </div>
              <div className="user-info">
                <h3>{userData.name}</h3>
                <p>{userData.membership}</p>
                <p>Member since {userData.joinDate}</p>
              </div>
            </div>
            
            <nav className="dashboard-nav">
              <button 
                className={`nav-item ${activeTab === 'overview' ? 'active' : ''}`}
                onClick={() => handleTabChange('overview')}
              >
                <span className="nav-icon">📊</span>
                Overview
              </button>
              
              <button 
                className={`nav-item ${activeTab === 'applications' ? 'active' : ''}`}
                onClick={() => handleTabChange('applications')}
              >
                <span className="nav-icon">📋</span>
                Applications
              </button>
              
              <button 
                className={`nav-item ${activeTab === 'favorites' ? 'active' : ''}`}
                onClick={() => handleTabChange('favorites')}
              >
                <span className="nav-icon">❤️</span>
                Favorites
              </button>
              
              <button 
                className={`nav-item ${activeTab === 'profile' ? 'active' : ''}`}
                onClick={() => handleTabChange('profile')}
              >
                <span className="nav-icon">👤</span>
                Profile
              </button>
              
              <div className="nav-divider"></div>
              
              <Link to="/pets" className="nav-item">
                <span className="nav-icon">🐾</span>
                Browse Pets
              </Link>
              
              <Link to="/" className="nav-item">
                <span className="nav-icon">🏠</span>
                Back to Home
              </Link>
            </nav>
          </div>
          
          <div className="dashboard-main">
            {renderTabContent()}
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserDashboard;