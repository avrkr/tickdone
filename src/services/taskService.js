import axios from 'axios';

const API_URL = (import.meta.env.VITE_API_URL ? import.meta.env.VITE_API_URL.replace('/auth', '') : 'http://localhost:5000/api') + '/tasks';

const getTasks = async (token, params = {}) => {
    const response = await axios.get(API_URL, {
        headers: { Authorization: `Bearer ${token}` },
        params
    });
    return response.data;
};

const createTask = async (taskData, token) => {
    const response = await axios.post(API_URL, taskData, {
        headers: { Authorization: `Bearer ${token}` }
    });
    return response.data;
};

const updateTask = async (id, taskData, token) => {
    const response = await axios.put(`${API_URL}/${id}`, taskData, {
        headers: { Authorization: `Bearer ${token}` }
    });
    return response.data;
};

const deleteTask = async (id, token) => {
    const response = await axios.delete(`${API_URL}/${id}`, {
        headers: { Authorization: `Bearer ${token}` }
    });
    return response.data;
};

const taskService = {
    getTasks,
    createTask,
    updateTask,
    deleteTask
};

export default taskService;
