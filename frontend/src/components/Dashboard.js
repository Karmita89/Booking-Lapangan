import React from 'react';
import { Link } from 'react-router-dom';

const Dashboard = () => {
  return (
    <div>
      <h2>Welcome to Sports Field Booking</h2>
      <nav>
        <a href="/fields">View Fields</a> | 
        <a href="/book">Book a Field</a> | 
        <a href="/history">Booking History</a>
      </nav>
      <p style={{ textAlign: 'center', marginTop: '20px' }}>Choose an option above to get started.</p>
    </div>
  );
};

export default Dashboard;