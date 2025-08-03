import React, { useState } from 'react';
import { Link } from 'react-router-dom'; // Import Link for Login/Register pages
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'; // Import FontAwesomeIcon
import './Navbar.css';
import burgerLogo from '../assets/images/burgerLogo.png'; // Import the new burger logo

const Navbar = ({ onSearch }) => {
    const [showSearchBar, setShowSearchBar] = useState(false);
    const [searchTerm, setSearchTerm] = useState('');
    const [showAuthLinks, setShowAuthLinks] = useState(false); // New state for auth links

    const handleSearchClick = () => {
        setShowSearchBar(!showSearchBar);
        if (!showSearchBar) {
            setSearchTerm(''); // Clear search term when opening
            if (onSearch) onSearch(''); // Notify parent that search is cleared
        }
    };

    const handleSearchChange = (event) => {
        const term = event.target.value;
        setSearchTerm(term);
        if (onSearch) {
            onSearch(term);
        }
    };

    const handleBarsClick = () => {
        setShowAuthLinks(!showAuthLinks);
    };

    return (
        <nav className="navbar">
            <div className="navbar-brand">
                <img src={burgerLogo} alt="Burger Logo" className="navbar-logo" /> {/* New burger logo */}
            </div>
            <ul className="navbar-links">
                <li><a href="#homepage">Home</a></li>
                <li><a href="#menu-section">Menu</a></li>
                <li><a href="#about-us-section">About Us</a></li>
                <li><a href="#contact-section">Contact</a></li>
            </ul>
            <div className="navbar-icons">
                {showSearchBar && (
                    <input
                        type="text"
                        placeholder="Search hot items..."
                        className="search-input"
                        value={searchTerm}
                        onChange={handleSearchChange}
                    />
                )}
                <FontAwesomeIcon icon="search" onClick={handleSearchClick} style={{ cursor: 'pointer' }} />
                <FontAwesomeIcon icon="shopping-bag" />
                <div className="bars-icon-container">
                    <FontAwesomeIcon icon="bars" onClick={handleBarsClick} style={{ cursor: 'pointer' }} />
                    {showAuthLinks && (
                        <div className="auth-links-dropdown">
                            <Link to="/login">Login</Link>
                            <Link to="/register">Register</Link>
                        </div>
                    )}
                </div>
            </div>
        </nav>
    );
};

export default Navbar; 