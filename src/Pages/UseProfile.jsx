// components/UserProfile.jsx (Uses Auth + Theme)

import { useState } from "react";
import { useTheme } from "../hooks/useTheme";
import { useAuth } from "../hooks/useAuth";


const UserProfile = () => {
    const { user, login, register, loading, error } = useAuth();
    const { isLightMode } = useTheme();
    const [isLogin, setIsLogin] = useState(true);
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: ''
    });

    const handleSubmit = async (e) => {
        e.preventDefault();
        let result;
        
        if (isLogin) {
            result = await login(formData.email, formData.password);
        } else {
            result = await register(formData.name, formData.email, formData.password);
        }
        
        if (result?.success) {
            alert(isLogin ? 'Login successful!' : 'Registration successful!');
        }
    };

    const containerStyle = {
        backgroundColor: isLightMode ? '#fff' : '#444',
        color: isLightMode ? '#333' : '#fff',
        padding: '20px',
        borderRadius: '8px',
        maxWidth: '400px',
        margin: '20px auto',
        boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
    };

    if (user) {
        return (
            <div style={containerStyle}>
                <h2>User Profile</h2>
                <p><strong>Name:</strong> {user.name}</p>
                <p><strong>Email:</strong> {user.email}</p>
                <p><strong>User ID:</strong> {user.id}</p>
            </div>
        );
    }

    return (
        <div style={containerStyle}>
            <h2>{isLogin ? 'Login' : 'Register'}</h2>
            <form onSubmit={handleSubmit}>
                {!isLogin && (
                    <input
                        type="text"
                        placeholder="Name"
                        value={formData.name}
                        onChange={(e) => setFormData({...formData, name: e.target.value})}
                        style={{ width: '100%', marginBottom: '10px', padding: '8px' }}
                        required
                    />
                )}
                <input
                    type="email"
                    placeholder="Email"
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                    style={{ width: '100%', marginBottom: '10px', padding: '8px' }}
                    required
                />
                <input
                    type="password"
                    placeholder="Password"
                    value={formData.password}
                    onChange={(e) => setFormData({...formData, password: e.target.value})}
                    style={{ width: '100%', marginBottom: '10px', padding: '8px' }}
                    required
                />
                <button 
                    type="submit" 
                    disabled={loading}
                    style={{ width: '100%', padding: '10px', marginBottom: '10px' }}
                >
                    {loading ? 'Loading...' : (isLogin ? 'Login' : 'Register')}
                </button>
            </form>
            <button onClick={() => setIsLogin(!isLogin)}>
                {isLogin ? 'Need an account? Register' : 'Have an account? Login'}
            </button>
            {error && <p style={{ color: 'red', marginTop: '10px' }}>{error}</p>}
        </div>
    );
};

export default UserProfile;