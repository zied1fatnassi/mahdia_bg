import { createContext, useState, useEffect, useContext } from 'react';
import authService from '../services/authService';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Check for stored user on mount
        const storedUser = authService.getCurrentUser();
        if (storedUser) {
            setUser(storedUser);
        }
        setLoading(false);
    }, []);

    const login = async (email, password) => {
        const data = await authService.login(email, password);
        // authService.login handles localStorage, we just update state here
        // But wait, authService.login returns data, we should probably get the user from there or re-read it
        // Let's assume authService.login returns { user, token } or similar
        // Based on my previous implementation of authService:
        // if (response.data.token) { localStorage... } return response.data;
        // So we can just set user from the response or get it from storage
        const currentUser = authService.getCurrentUser();
        setUser(currentUser);
        return data;
    };

    const register = async (userData) => {
        const data = await authService.register(userData);
        const currentUser = authService.getCurrentUser();
        setUser(currentUser);
        return data;
    };

    const logout = () => {
        authService.logout();
        setUser(null);
    };

    return (
        <AuthContext.Provider value={{ user, login, register, logout, loading }}>
            {!loading && children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
};

export default AuthContext;
