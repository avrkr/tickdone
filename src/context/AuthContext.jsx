import { createContext, useState, useEffect, useContext } from 'react';
import authService from '../services/authService';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(JSON.parse(localStorage.getItem('user')) || null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Auto-login or refresh token logic could go here
        setLoading(false);
    }, []);

    const login = async (userData) => {
        const data = await authService.login(userData);
        localStorage.setItem('user', JSON.stringify(data));
        setUser(data);
        return data;
    };

    const signup = async (userData) => {
        return await authService.signup(userData);
    };

    const logout = async () => {
        await authService.logout();
        localStorage.removeItem('user');
        setUser(null);
    };

    const value = {
        user,
        setUser,
        login,
        signup,
        logout,
        loading
    };

    return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
};
