// src/pages/AdminDashboard.js
import React, { useState, useEffect } from 'react';
import '../styles/pages/Dashboard.css';

const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState('overview');
  const [adminData, setAdminData] = useState({
    name: 'Admin User',
    role: 'Administrator',
    lastLogin: 'Today at 2:30 PM'
  });
  
  const [stats, setStats] = useState({
    totalPets: 124,
    adoptedPets: 89,
    pendingApplications: 23,
    newUsers: 15
  });
  
  const [recentApplications, setRecentApplications] = useState([
    {
      id: 1,
      applicant: 'John Doe',
      petName: 'Max',
      petType: 'Golden Retriever',
      status: 'Pending',
      date: '2023-04-25',
      urgency: 'High'
    },
    {
      id: 2,
      applicant: 'Jane Smith',
      petName: 'Luna',
      petType: 'Siamese Cat',
      status: 'Pending',
      date: '2023-04-24',
      urgency: 'Medium'
    },
    {
      id: 3,
      applicant: 'Robert Johnson',
      petName: 'Rocky',
      petType: 'Bulldog',
      status: 'Approved',
      date: '2023-04-23',
      urgency: 'Low'
    },
    {
      id: 4,
      applicant: 'Sarah Williams',
      petName: 'Bella',
      petType: 'Maine Coon',
      status: 'Rejected',
      date: '2023-04-22',
      urgency: 'Medium'
    }
  ]);
  
  const [recentActivities, setRecentActivities] = useState([
    {
      id: 1,
      action: 'Application Approved',
      target: 'Max adoption by John Doe',
      time: '2 hours ago',
      user: 'Admin User'
    },
    {
      id: 2,
      action: 'New Pet Added',
      target: 'Charlie the Beagle',
      time: '5 hours ago',
      user: 'Admin User'
    },
    {
      id: 3,
      action: 'User Registered',
      target: 'newuser@example.com',
      time: 'Yesterday',
      user: 'System'
    },
    {
      id: 4,
      action: 'Application Rejected',
      target: 'Bella adoption by Sarah Williams',
      time: '2 days ago',
      user: 'Admin User'
    }
  ]);

  // Simulate loading data
  useEffect(() => {
    // In a real app, you would fetch admin data from an API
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
                <h3>Total Pets</h3>
                <div className="card-value">{stats.totalPets}</div>
                <p>Pets in the system</p>
              </div>
              
              <div className="dashboard-card">
                <h3>Adopted Pets</h3>
                <div className="card-value">{stats.adoptedPets}</div>
                <p>Successfully adopted</p>
              </div>
              
              <div className="dashboard-card">
                <h3>Pending Applications</h3>
                <div className="card-value">{stats.pendingApplications}</div>
                <p>Needing review</p>
              </div>
              
              <div className="dashboard-card">
                <h3>New Users</h3>
                <div className="card-value">{stats.newUsers}</div>
                <p>This month</p>
              </div>
            </div>
            
            <div className="dashboard-row">
              <div className="recent-applications">
                <h3>Recent Applications</h3>
                <div className="applications-list">
                  {recentApplications.map(application => (
                    <div key={application.id} className="application-item">
                      <div className="application-details">
                        <h4>{application.petName} - {application.petType}</h4>
                        <p>Applicant: {application.applicant}</p>
                        <p>Date: {application.date}</p>
                      </div>
                      
                      <div className="application-status">
                        <div className={`status-badge ${application.status.toLowerCase()}`}>
                          {application.status}
                        </div>
                        <div className={`urgency-badge ${application.urgency.toLowerCase()}`}>
                          {application.urgency}
                        </div>
                        
                        <div className="application-actions">
                          <button className="btn-primary btn-sm">Review</button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
                
                <button className="btn-secondary">View All Applications</button>
              </div>
              
              <div className="recent-activities">
                <h3>Recent Activities</h3>
                <div className="activity-list">
                  {recentActivities.map(activity => (
                    <div key={activity.id} className="activity-item">
                      <div className="activity-icon">📝</div>
                      <div className="activity-content">
                        <p><strong>{activity.action}</strong>: {activity.target}</p>
                        <span className="activity-time">{activity.time} by {activity.user}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        );
      
      case 'pets':
        return (
          <div className="tab-content">
            <div className="tab-header">
              <h2>Pet Management</h2>
              <button className="btn-primary">Add New Pet</button>
            </div>
            
            <div className="filters">
              <input type="text" placeholder="Search pets..." />
              <select>
                <option>All Statuses</option>
                <option>Available</option>
                <option>Adopted</option>
                <option>Pending</option>
              </select>
              <select>
                <option>All Types</option>
                <option>Dog</option>
                <option>Cat</option>
                <option>Other</option>
              </select>
            </div>
            
            <div className="pets-table">
              <table>
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Type</th>
                    <th>Breed</th>
                    <th>Age</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Max</td>
                    <td>Dog</td>
                    <td>Golden Retriever</td>
                    <td>2 years</td>
                    <td><span className="status-badge available">Available</span></td>
                    <td>
                      <button className="btn-primary btn-sm">Edit</button>
                      <button className="btn-secondary btn-sm">View</button>
                    </td>
                  </tr>
                  <tr>
                    <td>Luna</td>
                    <td>Cat</td>
                    <td>Siamese</td>
                    <td>1.5 years</td>
                    <td><span className="status-badge pending">Pending</span></td>
                    <td>
                      <button className="btn-primary btn-sm">Edit</button>
                      <button className="btn-secondary btn-sm">View</button>
                    </td>
                  </tr>
                  <tr>
                    <td>Rocky</td>
                    <td>Dog</td>
                    <td>Bulldog</td>
                    <td>3 years</td>
                    <td><span className="status-badge adopted">Adopted</span></td>
                    <td>
                      <button className="btn-primary btn-sm">Edit</button>
                      <button className="btn-secondary btn-sm">View</button>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        );
      
      case 'applications':
        return (
          <div className="tab-content">
            <div className="tab-header">
              <h2>Adoption Applications</h2>
              <button className="btn-primary">Export Data</button>
            </div>
            
            <div className="filters">
              <input type="text" placeholder="Search applications..." />
              <select>
                <option>All Statuses</option>
                <option>Pending</option>
                <option>Approved</option>
                <option>Rejected</option>
              </select>
            </div>
            
            <div className="applications-table">
              <table>
                <thead>
                  <tr>
                    <th>Application ID</th>
                    <th>Applicant</th>
                    <th>Pet</th>
                    <th>Date</th>
                    <th>Status</th>
                    <th>Urgency</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {recentApplications.map(app => (
                    <tr key={app.id}>
                      <td>#{app.id}</td>
                      <td>{app.applicant}</td>
                      <td>{app.petName} ({app.petType})</td>
                      <td>{app.date}</td>
                      <td><span className={`status-badge ${app.status.toLowerCase()}`}>{app.status}</span></td>
                      <td><span className={`urgency-badge ${app.urgency.toLowerCase()}`}>{app.urgency}</span></td>
                      <td>
                        <button className="btn-primary btn-sm">Review</button>
                        <button className="btn-secondary btn-sm">Details</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        );
      
      case 'users':
        return (
          <div className="tab-content">
            <div className="tab-header">
              <h2>User Management</h2>
              <button className="btn-primary">Add New User</button>
            </div>
            
            <div className="filters">
              <input type="text" placeholder="Search users..." />
              <select>
                <option>All Roles</option>
                <option>Admin</option>
                <option>User</option>
                <option>Volunteer</option>
              </select>
              <select>
                <option>All Statuses</option>
                <option>Active</option>
                <option>Inactive</option>
              </select>
            </div>
            
            <div className="users-table">
              <table>
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Role</th>
                    <th>Joined</th>
                    <th>Status</th>
                    <th>Applications</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>John Doe</td>
                    <td>john@example.com</td>
                    <td>User</td>
                    <td>2023-01-15</td>
                    <td><span className="status-badge active">Active</span></td>
                    <td>3</td>
                    <td>
                      <button className="btn-primary btn-sm">Edit</button>
                      <button className="btn-secondary btn-sm">View</button>
                    </td>
                  </tr>
                  <tr>
                    <td>Jane Smith</td>
                    <td>jane@example.com</td>
                    <td>User</td>
                    <td>2023-02-20</td>
                    <td><span className="status-badge active">Active</span></td>
                    <td>1</td>
                    <td>
                      <button className="btn-primary btn-sm">Edit</button>
                      <button className="btn-secondary btn-sm">View</button>
                    </td>
                  </tr>
                  <tr>
                    <td>Admin User</td>
                    <td>admin@example.com</td>
                    <td>Admin</td>
                    <td>2022-11-05</td>
                    <td><span className="status-badge active">Active</span></td>
                    <td>0</td>
                    <td>
                      <button className="btn-primary btn-sm">Edit</button>
                      <button className="btn-secondary btn-sm">View</button>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        );
      
      case 'reports':
        return (
          <div className="tab-content">
            <h2>Reports & Analytics</h2>
            
            <div className="reports-grid">
              <div className="report-card">
                <h3>Adoption Rate</h3>
                <div className="chart-placeholder">
                  <p>Chart would appear here</p>
                </div>
                <button className="btn-secondary">Download Report</button>
              </div>
              
              <div className="report-card">
                <h3>Monthly Applications</h3>
                <div className="chart-placeholder">
                  <p>Chart would appear here</p>
                </div>
                <button className="btn-secondary">Download Report</button>
              </div>
              
              <div className="report-card">
                <h3>Pet Types Distribution</h3>
                <div className="chart-placeholder">
                  <p>Chart would appear here</p>
                </div>
                <button className="btn-secondary">Download Report</button>
              </div>
              
              <div className="report-card">
                <h3>User Demographics</h3>
                <div className="chart-placeholder">
                  <p>Chart would appear here</p>
                </div>
                <button className="btn-secondary">Download Report</button>
              </div>
            </div>
          </div>
        );
      
      default:
        return <div className="tab-content">Select a tab</div>;
    }
  };

  return (
    <div className="dashboard-page admin-dashboard">
      <div className="dashboard-container">
        <div className="dashboard-header">
          <h1>Admin Dashboard</h1>
          <p>Welcome back, {adminData.name}. Last login: {adminData.lastLogin}</p>
        </div>
        
        <div className="dashboard-content">
          <div className="dashboard-sidebar">
            <div className="user-profile">
              <div className="user-avatar admin">
                {adminData.name.charAt(0)}
              </div>
              <div className="user-info">
                <h3>{adminData.name}</h3>
                <p>{adminData.role}</p>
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
                className={`nav-item ${activeTab === 'pets' ? 'active' : ''}`}
                onClick={() => handleTabChange('pets')}
              >
                <span className="nav-icon">🐾</span>
                Pet Management
              </button>
              
              <button 
                className={`nav-item ${activeTab === 'applications' ? 'active' : ''}`}
                onClick={() => handleTabChange('applications')}
              >
                <span className="nav-icon">📋</span>
                Applications
              </button>
              
              <button 
                className={`nav-item ${activeTab === 'users' ? 'active' : ''}`}
                onClick={() => handleTabChange('users')}
              >
                <span className="nav-icon">👥</span>
                User Management
              </button>
              
              <button 
                className={`nav-item ${activeTab === 'reports' ? 'active' : ''}`}
                onClick={() => handleTabChange('reports')}
              >
                <span className="nav-icon">📈</span>
                Reports
              </button>
              
              <div className="nav-divider"></div>
              
              <button className="nav-item">
                <span className="nav-icon">⚙️</span>
                Settings
              </button>
              
              <button className="nav-item">
                <span className="nav-icon">🚪</span>
                Logout
              </button>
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

export default AdminDashboard;