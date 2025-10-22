import axios from 'axios';

const API_URL = 'http://localhost:5000/api/users';

export const userAPI = {
  // Get all users
  getUsers: async () => {
    try {
      const response = await axios.get(API_URL);
      return response.data;
    } catch (error) {
      throw error.response?.data || { message: 'Error fetching users' };
    }
  },

  // Get single user
  getUser: async (id) => {
    try {
      const response = await axios.get(`${API_URL}/${id}`);
      return response.data;
    } catch (error) {
      throw error.response?.data || { message: 'Error fetching user' };
    }
  },

  // Create user
  createUser: async (userData) => {
    try {
      const response = await axios.post(API_URL, userData);
      return response.data;
    } catch (error) {
      throw error.response?.data || { message: 'Error creating user' };
    }
  },

  // Update user
  updateUser: async (id, userData) => {
    try {
      const response = await axios.put(`${API_URL}/${id}`, userData);
      return response.data;
    } catch (error) {
      throw error.response?.data || { message: 'Error updating user' };
    }
  },

  // Delete user
  deleteUser: async (id) => {
    try {
      const response = await axios.delete(`${API_URL}/${id}`);
      return response.data;
    } catch (error) {
      throw error.response?.data || { message: 'Error deleting user' };
    }
  }
};
