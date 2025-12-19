import axios from 'axios';

const API_URL = (import.meta.env.VITE_API_URL?.replace('/auth', '/users')) || 'http://localhost:5000/api/users';

const userService = {
    updateProfile: async (userData, token) => {
        const response = await axios.put(`${API_URL}/profile`, userData, {
            headers: { Authorization: `Bearer ${token}` }
        });
        return response.data;
    },
    updatePassword: async (passwordData, token) => {
        const response = await axios.put(`${API_URL}/profile/password`, passwordData, {
            headers: { Authorization: `Bearer ${token}` }
        });
        return response.data;
    }
};

export default userService;
