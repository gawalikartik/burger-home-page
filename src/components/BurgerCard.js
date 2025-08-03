import React from 'react';
import './BurgerCard.css';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faHeart, faShoppingBag, faArrowRight } from '@fortawesome/free-solid-svg-icons';

const BurgerCard = ({ image, name, price }) => {
    return (
        <div className="burger-card">
            <div className="burger-image-container">
                <img src={image} alt={name} className="burger-image" />
                <FontAwesomeIcon icon={faHeart} className="heart-icon" />
            </div>
            <h3 className="burger-name">{name}</h3>
            <div className="burger-details">
                <span className="burger-price">₹{price}</span>
                <div className="burger-actions">
                    <FontAwesomeIcon icon={faShoppingBag} className="shopping-bag-icon" />
                    <FontAwesomeIcon icon={faArrowRight} className="arrow-right-icon" />
                </div>
            </div>
        </div>
    );
};

export default BurgerCard; 