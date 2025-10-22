import React from 'react';

const UserList = ({ users, onEdit, onDelete, loading }) => {
  if (loading) {
    return (
      <div className="loading">
        <p>Loading users...</p>
      </div>
    );
  }

  if (users.length === 0) {
    return (
      <div className="no-users">
        <p>No users found. Add a user to get started!</p>
      </div>
    );
  }

  return (
    <div className="user-list">
      {users.map(user => (
        <div key={user._id} className="user-item">
          <div className="user-info">
            <h3>{user.name}</h3>
            <p><strong>Email:</strong> {user.email}</p>
            <p><strong>Age:</strong> {user.age}</p>
          </div>
          <div className="user-actions">
            <button 
              className="btn btn-warning" 
              onClick={() => onEdit(user)}
            >
              Edit
            </button>
            <button 
              className="btn btn-danger" 
              onClick={() => onDelete(user._id, user.name)}
            >
              Delete
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default UserList;
