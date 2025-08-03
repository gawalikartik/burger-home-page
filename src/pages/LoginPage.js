import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom'; // Import useNavigate for programmatic navigation
import '../index.css'; // Assuming global styles
import './LoginPage.css'; // New CSS file for LoginPage
// import backgroundVideo from '../assets/videos/login-bg.mp4'; // Removed background video import

const LoginPage = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const navigate = useNavigate();

    const handleSubmit = (e) => {
        e.preventDefault();
        // Here you would typically validate the credentials with your backend
        console.log('Login attempt with:', { email, password });
        
        // For demo purposes, we'll simulate a successful login
        // In a real app, you would await an API response here
        const isLoginSuccessful = true; // Replace with actual authentication logic
        
        if (isLoginSuccessful) {
            // Redirect to home page on successful login
            navigate('/');
        } else {
            alert('Invalid credentials. Please try again.');
        }
    };

    return (
        <div className="login-page-container">
            {/* Removed video element */}
            <div className="login-overlay"></div>
            <div className="auth-form-creative">
                <h2>Login</h2>
                <form onSubmit={handleSubmit}>
                    <div className="form-group floating-label-group">
                        <input
                            type="email"
                            id="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                        />
                        <label htmlFor="email">Email address</label>
                    </div>
                    <div className="form-group floating-label-group">
                        <input
                            type="password"
                            id="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                        />
                        <label htmlFor="password">Password</label>
                        <div className="forgot-password">
                            <Link to="/forgot-password">Forgot Password?</Link>
                        </div>
                    </div>
                    <button type="submit" className="btn-primary-creative">Login</button>
                </form>
                <p className="auth-link-creative">
                    Don't have an account? <Link to="/register">Register here</Link>
                </p>
            </div>
        </div>
    );
};

export default LoginPage; 