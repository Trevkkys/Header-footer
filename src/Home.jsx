import React from "react";
import "./Home.css";
import myImage from "./assets/homepic.jpg";
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700&display=swap" rel="stylesheet"></link>
import vpicone from "./assets/vpicone.jpg";
import vpictwo from "./assets/vpictwo.jpg";

function Home() {
<<<<<<< HEAD
    return (
        <div className="background-wrapper">
            <div className="page-wrapper">
                <header className="header">
                    <div className="header-left">
                        <h1 className="logo">Vitel Wireless</h1>

                        <nav className="nav">
                            <a href="#">Home</a>
                            <a href="#">About</a>
                            <a href="#">Contact</a>
                            <a href="#">FAQ</a>
                        </nav>
                    </div>

                    <div className="header-right">
                        <button className="login">Login</button>
                        <button className="signup">Signup</button>
                    </div>
                </header>

                {/* HERO SECTION */}
                <section className="hero">
                    <div className="hero-text">
                        <h2>
                            Reliable Mobile Network Across <span>Nigeria</span>
                        </h2>
                        <p>
                            Fast, affordable and reliable connectivity for calls, data and SMS.
                            Stay connected anytime, anywhere with Vitel Wireless.
                        </p>

                        <div className="hero-buttons">
                            <button className="primary-btn">Get Started</button>
                            <button className="secondary-btn">View Plans</button>
                        </div>
                    </div>

                    <div className="hero-image">
                        <img src={myImage} alt="Network coverage" />
                    </div>
                </section>

                <div className="products-container">
                    <div className="product-card" onClick={() => alert("Data Plans: Affordable and flexible data plans for all your internet needs.")}>
                        <h3>Data Plans</h3>
                    </div>

                    <div className="product-card" onClick={() => alert("Voice Plans: Clear and reliable voice plans to keep you connected with your loved ones.")}>
                        <h3>Voice Plans</h3>
                    </div>

                    <div className="product-card" onClick={() => alert("SMS Plans: Cost-effective SMS plans to stay in touch with friends and family.")}>
                        <h3>SMS Plans</h3>
                    </div>

                    <div className="product-card" onClick={() => alert("Roaming Services: Seamless roaming services to stay connected while traveling abroad.")}>
                        <h3>Roaming Services</h3>
                    </div>

                    <div className="product-card" onClick={() => alert("Buy a simcard: Get a new number or port an existing number with ease.")}>
                        <h3>Buy a Simcard</h3>
                    </div>

                    {/*this is the feature block i just added*/}
                    <div className="feature-block">
                        <div className="feature-text">
                            <h3>Our Mission</h3>
                            <p>To provide reliable and affordable mobile network services that connect people across Nigeria and empower them to stay connected with their loved ones.</p>
                        </div>
                        <div className="feature-image">
                            <img src={vpicone} alt="Our Mission" />
                        </div>
                    </div>
                    <div className="feature-block reverse">
                        <div className="feature-image">
                            <img src={vpictwo} alt="Our Vision" />
                        </div>
                        <div className="feature-text">
                            <h3>Our Vision</h3>
                            <p>To be the leading mobile network operator in Nigeria, known for our exceptional customer service, innovative products, and commitment to connecting people across the country.</p>
                        </div>
                    </div>
                </div>

                <footer className="footer">
                    <div className="footer-container">
                        <div className="footer-section">
                            <h3 onClick={() => alert("We build awesome React websites and teach coding.")}>About Us</h3>
                        </div>
                        <div className="footer-section">
                            <h3 onClick={() => alert("Email: martinsjamb@gmail.com\nPhone: +2349016810589")}>Contact Us</h3>
                        </div>
                        <div className="footer-section">
                            <h3 onClick={() => alert("Quick links:\nHome, About, Contact, FAQ")}>Quick links</h3>
                        </div>
                        <div className="footer-section">
                            <h3 onClick={() => alert("FAQ:\nwhat is your company policy, How do you handle customer complaints?")}>FAQ</h3>
                        </div>
                    </div>
                    <p className="footer-bottom"> 2026 all rights reserved @ <a href="https://www.gmail.com" target="_blank" rel="noopener noreferrer">www.gmail.com</a></p>
                </footer>
            </div>
        </div >
=======
    const products = [
        {
            productName: 'Data plans',
            productDescription: "Affordable and flexible data plans for all your internet needs."
        },

        {
            productName: 'Voice plans',
            productDescription: "Reliable voice plans to keep you connected to your loved ones."
        },

        {
            productName: 'Sms plans',
            productDescription: "Cost-effective sms plans to stay in touch."
        },

        {
            productName: 'Roaming services',
            productDescription: "Seamless roaming services to stay connected while travelling abroad."
        },

        {
            productName: 'Buy a simcard',
            productDescription: "Get a new number or port an existing number with ease."
        }
    ]

    products.map((item, index) => (
        <div
            key={index}
            className="product-card"
            onClick={() => alert(item.productDescription)
            }>
            <h3>{item.productName}</h3>
        </div>
    )
    )

    return (
        <div className="page-wrapper">
            <header className="header">
                <nav className="nav">
                    <a href="#">Home</a>
                    <a href="#">About</a>
                    <a href="#">Contact</a>
                    <a href="#">FAQ</a>
                </nav>

                <div className="header-right">
                    <button className="login">Login</button>
                    <button className="signup">Signup</button>
                </div>
            </header>

            {/* HERO SECTION */}
            <section className="hero">
                <div className="hero-text">
                    <h2>
                        Reliable Mobile Network Across <span>Nigeria</span>
                    </h2>
                    <p>
                        Fast, affordable and reliable connectivity for calls, data and SMS.
                        Stay connected anytime, anywhere with Vitel Wireless.
                    </p>

                    <div className="hero-buttons">
                        <button className="primary-btn">Get Started</button>
                        <button className="secondary-btn">View Plans</button>
                    </div>
                </div>


            </section>

            <div className="products-container">
                {products.map((item, index) => (
                    <div key={index} className="product-card" onClick={() => alert(`${item.productDescription}`)}>
                        <h3>{item.productName}</h3>
                    </div>
                )
                )
                }
                {/*this is the feature block i just added*/}
                <div className="feature-block">
                    <div className="feature-text">
                        <h3>Our Mission</h3>
                        <p>To provide reliable and affordable mobile network services that connect people across Nigeria and empower them to stay connected with their loved ones.</p>
                    </div>
                    <div className="feature-image">
                        <img src={vpicone} alt="Our Mission" />
                    </div>
                </div>
                <div className="feature-block reverse">
                    <div className="feature-image">
                        <img src={vpictwo} alt="Our Vision" />
                    </div>
                    <div className="feature-text">
                        <h3>Our Vision</h3>
                        <p>To be the leading mobile network operator in Nigeria, known for our exceptional customer service, innovative products, and commitment to connecting people across the country.</p>
                    </div>
                </div>
            </div>

            <footer className="footer">
                <div className="footer-container">
                    <div className="footer-section">
                        <h3 onClick={() => alert("We build awesome React websites and teach coding.")}>About Us</h3>
                    </div>
                    <div className="footer-section">
                        <h3 onClick={() => alert("Email: martinsjamb@gmail.com\nPhone: +2349016810589")}>Contact Us</h3>
                    </div>
                    <div className="footer-section">
                        <h3 onClick={() => alert("Quick links:\nHome, About, Contact, FAQ")}>Quick links</h3>
                    </div>
                    <div className="footer-section">
                        <h3 onClick={() => alert("FAQ:\nwhat is your company policy, How do you handle customer complaints?")}>FAQ</h3>
                    </div>
                </div>
                <p className="footer-bottom"> 2026 all rights reserved @ <a href="https://www.gmail.com" target="_blank" rel="noopener noreferrer">www.gmail.com</a></p>
            </footer>
        </div>
>>>>>>> 7cbfb0486fa55f061ed4266c2c8755efd6d6f7f2
    );
}

export default Home;