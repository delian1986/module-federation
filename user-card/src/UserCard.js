import React from 'react';

const UserCard = ({ user }) => {
  return (
    <div style={{
      border: '1px solid #ddd',
      borderRadius: '8px',
      padding: '16px',
      margin: '8px',
      backgroundColor: '#fff',
      boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
      maxWidth: '300px'
    }}>
      <img 
        src={user.avatar} 
        alt={user.name}
        style={{
          width: '60px',
          height: '60px',
          borderRadius: '50%',
          marginBottom: '12px'
        }}
      />
      <h3 style={{ margin: '0 0 8px 0', color: '#333' }}>
        {user.name}
      </h3>
      <p style={{ margin: '0', color: '#666', fontSize: '14px' }}>
        {user.email}
      </p>
    </div>
  );
};

export default UserCard;