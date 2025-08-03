import React, { useState } from 'react';
import Navbar from '../components/Navbar'; // Import the Navbar component
import BurgerCard from '../components/BurgerCard'; // Import the new BurgerCard component
import HowItWorksCard from '../components/HowItWorksCard'; // Import the HowItWorksCard component
import './HomePage.css'; // Import the new CSS file
import floatingBurger from '../assets/images/exploding-burger-with-vegetables-melted-cheese-black-background-generative-ai.jpg'; // Import the new background image
import chefBurger from '../assets/images/portrait-chef-cook-holding-fast-food-burger.png'; // Import the chef burger image
import vegCrispyBurger from '../assets/images/Group 41.png'; // Burger image 1
import hotCrispyBurger from '../assets/images/Group 42.png'; // Burger image 2
import vegVegyBurger from '../assets/images/Group 43.png'; // Burger image 3
import anotherBurger from '../assets/images/Group 40.png'; // Burger image 4
import burgerComboImage from '../assets/images/Rose Gold Feminine Calligraphy Monogram Logo(72) 2.png'; // New combo image (corrected path)
import burgerLogo from '../assets/images/burgerLogo.png'; // Placeholder icon 1
import group40 from '../assets/images/Group 40.png'; // Placeholder icon 3
import Footer from '../components/Footer'; // Import the Footer component

const HomePage = () => {
    const [searchTerm, setSearchTerm] = useState('');

    const handleSearch = (term) => {
        setSearchTerm(term);
    };

    const burgerData = [
        { image: vegCrispyBurger, name: "Veg Crispy Burger", price: "250.00" },
        { image: hotCrispyBurger, name: "Hot Crispy Burger", price: "250.00" },
        { image: vegVegyBurger, name: "Veg Vegy Burger", price: "250.00" },
        { image: anotherBurger, name: "Another Burger", price: "250.00" },
    ];

    const filteredBurgers = burgerData.filter(burger =>
        burger.name.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="homepage" id="homepage" style={{ '--bg-image': `url(${floatingBurger})` }}>
            <Navbar onSearch={handleSearch} /> {/* Pass onSearch prop */}
            <div className="homepage-main-section">
                <div className="homepage-content">
                    <h1 className="main-text">Crispy, Crunchy,<br></br> Veggie Deliciousness!</h1>
                    <p className="sub-text">Burgers That Love the Earth!</p>
                </div>
                <img src={chefBurger} alt="Chef holding burger" className="chef-burger" />
            </div>
            <div className="homepage-bottom-text">
                <h2 className="hot-items-title">--Hot Items--</h2>
                <p className="organic-ingredients-text">Locally sourced, organic ingredients for a fresh and eco-friendly experience</p>
            </div>
            <div className="burger-cards-container" id="menu-section">
                {filteredBurgers.map((burger, index) => (
                    <BurgerCard key={index} image={burger.image} name={burger.name} price={burger.price} />
                ))}
            </div>
            <div className="homepage-promo-section">
                <p className="promo-text">Get Up to 50%<br></br> Off on your two order's</p>
                <img src={burgerComboImage} alt="Burger Combo" className="burger-combo-image" />
            </div>
            <div className="who-are-we-section" id="about-us-section">
                <h2 className="who-are-we-title">WHO WE ARE</h2>
            </div>
            <div className="community-text-section">
                <p className="community-text">Community-Focused Initiatives

Collaborations with local farms to source fresh, organic ingredients.

Partnerships with environmental NGOs for clean-up drives, tree planting, and zero-waste campaigns.

Hosting community events such as “Build Your Own Burger” workshops or plant-based cooking demos.

Offering student and senior discounts to make healthy eating more accessible.

Social Media Integration

Seamless photo and review sharing on platforms like Instagram, Facebook, and X (formerly Twitter).

</p>
            </div>
            <div className="how-it-works-section">
                <h2 className="how-it-works-title">--How does it works--</h2>
                <div className="how-it-works-cards-container">
                    <HowItWorksCard
                        icon={burgerLogo}
                        title="Choose Your Meals"
                        description="Browse our diverse menu, customize your burgers, and add them to your cart."
                    />
                    <HowItWorksCard
                        icon={burgerLogo}
                        title="Track Order"
                        description="Monitor your order in real-time, from preparation to delivery, with live updates."
                    />
                    <HowItWorksCard
                        icon={group40}
                        title="Collect Order"
                        description="Pick up your freshly made burgers, or have them delivered right to your door."
                    />
                </div>
            </div>

            {/* <img src={explodingBurger} alt="Exploding Burger" className="exploding-burger" /> */}
            <Footer id="contact-section" /> {/* Render the Footer component */}
        </div>
    );
};

export default HomePage; 