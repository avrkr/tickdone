import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api/auth';

const axiosInstance = axios.create({
    baseURL: API_URL,
    withCredentials: true,
});

const signup = async (userData) => {
    const response = await axiosInstance.post('/signup', userData);
    return response.data;
};

const login = async (userData) => {
    const response = await axiosInstance.post('/login', userData);
    return response.data;
};

const logout = async () => {
    const response = await axiosInstance.post('/logout');
    return response.data;
};

const verifyEmail = async (token) => {
    const response = await axiosInstance.get(`/verify/${token}`);
    return response.data;
};

const forgotPassword = async (email) => {
    const response = await axiosInstance.post('/forgotpassword', { email });
    return response.data;
};

const resetPassword = async (token, password) => {
    const response = await axiosInstance.put(`/resetpassword/${token}`, { password });
    return response.data;
};

const refreshToken = async () => {
    const response = await axiosInstance.post('/refresh');
    return response.data;
};

const authService = {
    signup,
    login,
    logout,
    verifyEmail,
    forgotPassword,
    resetPassword,
    refreshToken,
    axiosInstance
};

export default authService;
