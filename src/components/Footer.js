import React from 'react';
import './Footer.css'; // Import the CSS for the Footer

const Footer = ({ id }) => {
    return (
        <footer className="footer" id={id}>
            <div className="footer-section">
                <h3 className="footer-heading">Service</h3>
                <ul className="footer-list">
                    <li><a href="#menu-section">Burger</a></li>
                    <li><a href="#menu-section">Menu</a></li>
                    <li><a href="#menu-section">Hot Item's</a></li>
                    <li><a href="#how-it-works-section">Services</a></li>
                </ul>
            </div>
            <div className="footer-section">
                <h3 className="footer-heading">About</h3>
                <ul className="footer-list">
                    <li><a href="#about-us-section">Follow Us</a></li>
                    <li><a href="#">Facebook</a></li>
                    <li><a href="#">Instagram</a></li>
                    <li><a href="#">Tweeter</a></li>
                    <li><a href="#">Linked In</a></li>
                </ul>
            </div>
            <div className="footer-section">
                <h3 className="footer-heading">Subscribe For Updates</h3>
                <p className="footer-contact">+91 9876543210</p>
                <p className="footer-contact">Mail@gmail.com</p>
                <p className="footer-contact">Xyz, any warw rode, location</p>
            </div>
        </footer>
    );
};

export default Footer; 