import React, { useState, useEffect } from 'react';
import UserList from './components/UserList';
import UserForm from './components/UserForm';
import { userAPI } from './services/api';
import './index.css';

function App() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingUser, setEditingUser] = useState(null);
  const [message, setMessage] = useState({ text: '', type: '' });

  // Load users on component mount
  useEffect(() => {
    loadUsers();
  }, []);

  const loadUsers = async () => {
    try {
      setLoading(true);
      const response = await userAPI.getUsers();
      setUsers(response.data);
    } catch (error) {
      showMessage('Error loading users: ' + (error.message || 'Unknown error'), 'error');
    } finally {
      setLoading(false);
    }
  };

  const showMessage = (text, type) => {
    setMessage({ text, type });
    setTimeout(() => setMessage({ text: '', type: '' }), 5000);
  };

  const handleAddUser = () => {
    setEditingUser(null);
    setShowForm(true);
  };

  const handleEditUser = (user) => {
    setEditingUser(user);
    setShowForm(true);
  };

  const handleFormSubmit = async (userData) => {
    try {
      if (editingUser) {
        // Update existing user
        await userAPI.updateUser(editingUser._id, userData);
        showMessage('User updated successfully!', 'success');
      } else {
        // Create new user
        await userAPI.createUser(userData);
        showMessage('User created successfully!', 'success');
      }
      
      setShowForm(false);
      setEditingUser(null);
      loadUsers(); // Reload users
    } catch (error) {
      showMessage('Error: ' + (error.message || 'Unknown error'), 'error');
    }
  };

  const handleFormCancel = () => {
    setShowForm(false);
    setEditingUser(null);
  };

  const handleDeleteUser = async (userId, userName) => {
    if (window.confirm(`Are you sure you want to delete ${userName}?`)) {
      try {
        await userAPI.deleteUser(userId);
        showMessage('User deleted successfully!', 'success');
        loadUsers(); // Reload users
      } catch (error) {
        showMessage('Error: ' + (error.message || 'Unknown error'), 'error');
      }
    }
  };

  return (
    <div className="container">
      <div className="header">
        <h1>User Management System</h1>
        <p>Manage your users with ease</p>
      </div>

      {message.text && (
        <div className={`alert alert-${message.type === 'error' ? 'error' : 'success'}`}>
          {message.text}
        </div>
      )}

      <div className="card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
          <h2>Users ({users.length})</h2>
          <button className="btn btn-primary" onClick={handleAddUser}>
            Add New User
          </button>
        </div>
        
        <UserList 
          users={users} 
          onEdit={handleEditUser}
          onDelete={handleDeleteUser}
          loading={loading}
        />
      </div>

      {showForm && (
        <div className="modal">
          <div className="modal-content">
            <div className="modal-header">
              <h2>{editingUser ? 'Edit User' : 'Add New User'}</h2>
              <button className="close-btn" onClick={handleFormCancel}>
                ×
              </button>
            </div>
            <UserForm
              user={editingUser}
              onSubmit={handleFormSubmit}
              onCancel={handleFormCancel}
              isEdit={!!editingUser}
            />
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
