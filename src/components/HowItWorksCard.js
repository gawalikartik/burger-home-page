import React from 'react';
import './HowItWorksCard.css';

const HowItWorksCard = ({ icon, title, description }) => {
    return (
        <div className="how-it-works-card">
            <div className="how-it-works-icon-container">
                <img src={icon} alt="icon" className="how-it-works-icon" />
            </div>
            <h3 className="how-it-works-title-card">{title}</h3>
            <p className="how-it-works-description">{description}</p>
            <span className="how-it-works-arrow">&#8594;</span>
        </div>
    );
};

export default HowItWorksCard; 