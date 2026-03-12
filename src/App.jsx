import React from "react";
import { useState, useEffect } from "react";
import "./App.css";
import { FaSearch, FaUser, FaPhone } from "react-icons/fa";


export default function App() {

  const images = [
  "https://images.unsplash.com/photo-1501785888041-af3ef285b470",
  "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee",
  "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b"
];
const cities = [
    "Thailand",
    "Bali",
    "Ladakh",
    "Spiti Valley",
    "Himachal",
    "Tawang",
    "Bhutan",
    "Meghalaya",
    "Kashmir"
  ];

  const [imageIndex, setImageIndex] = useState(0);
  const [index, setIndex] = useState(0);
  const [showPopup, setShowPopup] = useState(false);
  const [isLogin, setIsLogin] = useState(true);

  useEffect(() => {
  const interval = setInterval(() => {
    setImageIndex((prev) => (prev + 1) % images.length);
  }, 3000); // 3 sec

  return () => clearInterval(interval);
}, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % cities.length);
    }, 2000);   // 2 sec me change

    return () => clearInterval(interval);
  }, []);



  return (
    <div className="page">


       <section
  className="hero"
  style={{
    backgroundImage: `url(${images[imageIndex]})`
  }}
>

  <div className="overlay">

    <div className="hero-left">

  <h1>
    Trip to <span className="city">{cities[index]}</span>
  </h1>

  <h2 className="tagline">
    Wander | Travel | Connect | Repeat
  </h2>

  <p className="subline">
    Where Adventure meets Community
  </p>

  <span className="hash">#travelerforlife</span>

</div>

  </div>

</section>
       
<header className="navbar">
  <div className="nav-container">

    {/* LOGO */}
    <div className="logo">TripsnThrills</div>

    {/* MENU */}
    <nav className="menu">

      <div className="dropdown">
        <a href="#">Backpacking Trips</a>

        <div className="dropdown-content">
          <a href="#">Kasol Trip</a>
          <a href="#">Spiti Valley</a>
          <a href="#">Trek Packages</a>
        </div>
      </div>

      <div className="dropdown">
        <a href="#">Biking Trips</a>

        <div className="dropdown-content">
          <a href="#">Leh Ladakh</a>
          <a href="#">Spiti Bike Trip</a>
          <a href="#">Manali Bike Tour</a>
        </div>
      </div>

      <div className="dropdown">
        <a href="#">Honeymoon Trips</a>

        <div className="dropdown-content">
          <a href="#">Manali Honeymoon</a>
          <a href="#">Kashmir Package</a>
          <a href="#">Goa Honeymoon</a>
        </div>
      </div>

      <div className="dropdown">
        <a href="#">More</a>

        <div className="dropdown-content">
          <a href="#">Family Tours</a>
          <a href="#">Group Tours</a>
          <a href="#">Corporate Tours</a>
        </div>
      </div>

    </nav>

    {/* CONTACT BUTTON */}
    <div className="right-icons">

  <div className="tooltip">
    <a className="call-btn" href="tel:+919876543210">
      <FaPhone />
    </a>
    <span className="tooltip-text">Call</span>
  </div>

  <div className="tooltip">
    <button className="icon-btn">
      <FaSearch />
    </button>
    <span className="tooltip-text">Search</span>
  </div>

  <div className="tooltip">
    <button className="icon-btn">
      <FaUser />
    </button>
    <span className="tooltip-text">Profile</span>
  </div>

</div>

  </div>
</header>


{showPopup && (
  <div className="popup-overlay">

    <div className="popup">

      <button className="close-btn" onClick={() => setShowPopup(false)}>
        X
      </button>

      <h2>{isLogin ? "Login" : "Register"}</h2>

      <form>

        {!isLogin && (
          <input type="text" placeholder="Full Name" />
        )}

        <input type="email" placeholder="Email" />
        <input type="password" placeholder="Password" />

        <button type="submit">
          {isLogin ? "Login" : "Register"}
        </button>

      </form>

      <p>
        {isLogin ? "Don't have account?" : "Already have account?"}

        <span
          onClick={() => setIsLogin(!isLogin)}
          style={{color:"blue",cursor:"pointer"}}
        >
          {isLogin ? " Register" : " Login"}
        </span>

      </p>

    </div>

  </div>
)}
      {/* HERO */}
      {/* <section className="hero">
        <div className="overlay">
          <h1>Manali Tour Package</h1>
          <p>Experience Snow, Mountains & Adventure</p>
          <button className="cta">Get Best Deal</button>
        </div>
      </section> */}

      {/* MAIN CONTENT */}
      <div className="container">

        {/* LEFT CONTENT */}
        <div className="left">

          {/* OVERVIEW */}
          <section className="overview">

<h2>🏔 Manali Tour Overview</h2>

<p className="overview-text">
Manali is one of India’s most popular hill stations, surrounded by
snow-covered mountains, lush valleys, and thrilling adventure spots.
This package is perfect for couples, families, and friends who want
to experience nature, adventure, and relaxation together.
</p>

<div className="overview-highlights">

<div className="overview-card">
<h3>🏔 Beautiful Mountains</h3>
<p>Enjoy breathtaking Himalayan views and peaceful valleys.</p>
</div>

<div className="overview-card">
<h3>❄ Snow Adventures</h3>
<p>Experience snow activities like skiing and snowboarding.</p>
</div>

<div className="overview-card">
<h3>🛕 Famous Attractions</h3>
<p>Visit Hadimba Temple, Mall Road and Solang Valley.</p>
</div>

<div className="overview-card">
<h3>🚗 Comfortable Travel</h3>
<p>Enjoy hassle-free travel with cab and Volvo transport.</p>
</div>

</div>

</section>
{/* RATINGS */}
<section className="stats">

<h2 className="stats-title">Why Travelers Love Us</h2>

<div className="stats-grid">

<div className="stat-card">
<h3>10000+</h3>
<p>Reviews</p>
</div>

<div className="stat-card">
<h3>80000+</h3>
<p>Satisfied Travelers</p>
</div>

<div className="stat-card">
<h3>50+</h3>
<p>Destinations</p>
</div>

<div className="stat-card">
<h3>9 Years+</h3>
<p>Experience</p>
</div>

</div>

</section>

{/*TRIP PACKAGES */}

<section className="packages">

<h2>🌍 Our Trip Packages</h2>

<div className="package-grid">

<div className="package-card">
<img src="https://images.unsplash.com/photo-1626621341517-bbf3d9990a23" alt="Manali"/>
<div className="package-info">
<h3>Manali Adventure</h3>
<p>4 Nights / 5 Days</p>
<h4>₹12,999</h4>
<button>View Details</button>
</div>
</div>

<div className="package-card">
<img src="https://images.unsplash.com/photo-1501785888041-af3ef285b470" alt="Kashmir"/>
<div className="package-info">
<h3>Kashmir Paradise</h3>
<p>5 Nights / 6 Days</p>
<h4>₹18,999</h4>
<button>View Details</button>
</div>
</div>

<div className="package-card">
<img src="https://images.unsplash.com/photo-1544735716-392fe2489ffa" alt="Ladakh"/>
<div className="package-info">
<h3>Leh Ladakh Trip</h3>
<p>6 Nights / 7 Days</p>
<h4>₹24,999</h4>
<button>View Details</button>
</div>
</div>

</div>

</section>

          {/* ITINERARY */}
          <section className="box itinerary">

<h2>Tour Itinerary</h2>

<details className="day-card" open>
<summary>Day 1 – Delhi to Manali</summary>
<p>Evening departure from Delhi via Volvo. Overnight journey.</p>
</details>

<details className="day-card">
<summary>Day 2 – Manali Local Sightseeing</summary>
<p>Visit Hadimba Temple, Vashisht Kund, Tibetan Monastery, Mall Road.</p>
</details>

<details className="day-card">
<summary>Day 3 – Solang Valley & Snow Point</summary>
<p>Enjoy snow activities, ropeway, paragliding (optional).</p>
</details>

<details className="day-card">
<summary>Day 4 – Kullu & Manikaran</summary>
<p>River rafting point, shawl factory, Manikaran Sahib.</p>
</details>

<details className="day-card">
<summary>Day 5 – Return to Delhi</summary>
<p>Morning checkout and return journey.</p>
</details>

</section>

          {/* INCLUSIONS */}
          <section className="box inclusion-section">

  <div className="inc-card">

    <h3>✅ Inclusions</h3>

    <ul>
      <li>🚌 Volvo Bus (Delhi–Manali–Delhi)</li>
      <li>🏨 Hotel accommodation</li>
      <li>🍽 Breakfast & Dinner</li>
      <li>🚗 All sightseeing by cab</li>
      <li>📍 Pickup & drop</li>
    </ul>

  </div>

  <div className="exc-card">

    <h3>❌ Exclusions</h3>

    <ul>
      <li>⛰ Rohtang Pass permit</li>
      <li>💸 Personal expenses</li>
      <li>🪂 Adventure activities</li>
      <li>🍔 Any meals not mentioned</li>
    </ul>

  </div>

</section>

          {/* GALLERY */}
          <section className="box">
            <h2>Manali Gallery</h2>
            <div className="gallery">
              <img src="https://picsum.photos/1200/800" />
              <img src="https://picsum.photos/seed/manali/1200/800" />
              <img src="https://picsum.photos/1200/800" />
              <img src="https://picsum.photos/1200/800" />
              <img src="https://picsum.photos/1200/800" />
              <img src="https://picsum.photos/1200/800" />
            </div>
          </section>
          
        </div>

<section className="highlights">

<h2>✨ Tour Highlights</h2>

<div className="highlight-grid">

<div className="highlight-card">
<h3>🏔 Snow Adventures</h3>
<p>Enjoy snow activities and breathtaking views at Solang Valley.</p>
</div>

<div className="highlight-card">
<h3>🛕 Spiritual Visit</h3>
<p>Explore the famous Hadimba Temple and Manikaran Sahib.</p>
</div>

<div className="highlight-card">
<h3>🚗 Comfortable Travel</h3>
<p>All sightseeing included with comfortable cab service.</p>
</div>

<div className="highlight-card">
<h3>🌄 Scenic Views</h3>
<p>Experience beautiful mountains, rivers and valleys.</p>
</div>

</div>

</section>
        {/* RIGHT SIDEBAR */}
        <div className="right">

          {/* PRICE BOX */}
         <div className="right">

  <div className="sidebar-grid">

    {/* LEFT SIDE - PRICE + ENQUIRY */}
    <div>

      <div className="price-box">
        <h3>Starting Price</h3>
        <h1>₹6,999</h1>
        <p>Per Person</p>
        <button>Book Now</button>
      </div>

      <div className="enquiry">
        <form onSubmit={(e) => {
    e.preventDefault();
    alert("Your enquiry has been submitted!");
  }}>
  <div className="enquiry">
    <h3>📩 Quick Enquiry</h3>

    <input type="text" placeholder="Name" required />

    <input type="email" placeholder="Email" required />

    <input type="tel" placeholder="Phone" required />

    <textarea placeholder="Message" required />

    <button type="submit">Submit</button>
  </div>
</form>
      </div>

    </div>

    {/* RIGHT SIDE INFO */}
    <div className="sidebar-info">

      <div className="info-card">
        <h3>⭐ Tour Highlights</h3>
        <ul>
          <li>Solang Valley Visit</li>
          <li>Hadimba Temple</li>
          <li>Kullu & Manikaran</li>
        </ul>
      </div>

      <div className="info-card">
        <h3>💡 Why Choose Us</h3>
        <ul>
          <li>10+ Years Experience</li>
          <li>5000+ Happy Travellers</li>
          <li>24/7 Support</li>
        </ul>
      </div>

    </div>

  </div>

</div>

          {/* ENQUIRY FORM
          <div className="enquiry">
            <h3>Quick Enquiry</h3>
            <input placeholder="Name" />
            <input placeholder="Email" />
            <input placeholder="Phone" />
            <textarea placeholder="Message" />
            <button>Submit</button>
          </div> */}

        </div>
      </div>

      {/* FOOTER */}
      {/* FOOTER */}
<footer className="site-footer">
  <div className="footer-container">

    <div className="footer-col">
  <h4>We Accept</h4>

  <ul className="payment-list">
    <li>💳 Credit Card</li>
    <li>💳 Debit Card</li>
    <li>📱 Google Pay</li>
    <li>📱 PhonePe</li>
    <li>🏦 Net Banking</li>
  </ul>
</div>

    <div className="footer-col">
      <h4>Customer Support</h4>
      <p>Manali Package Phone Number</p>
      <p><strong>+91-xxxx-xxxx70</strong></p>
      <p>Manali Package Mobile Number</p>
      <p><strong>+91-xxxx-xxxx88</strong></p>
    </div>

    <div className="footer-col">
      <h4>Most Selling Packages</h4>
      <ul>
        <li>Manali Honeymoon Packages</li>
        <li>Manali Family Packages</li>
        <li>Manali Holiday Packages</li>
        <li>Kullu Manali Getways</li>
        <li>Manali Volvo Packages</li>
        <li>Manali Car Packages</li>
        <li>Manali Group Packages</li>
      </ul>
    </div>

    <div className="footer-col">
      <h4>Address</h4>
      <p>705, Somdutt Chamber 2, Bhikaji Cama Place, New Delhi- 110066</p>
      <h4>Call Us</h4>
      <p>09717114888, 09717297830
011-41047006</p>
       <h4>Email Us</h4>
       <p>Info@tripsnthrills.com</p>
    </div>

  </div>

  <div className="footer-bottom">
    © Copyright 2025, All Rights Reserved |
    Designed and Maintained by <strong>Skills-Boost Technology Pvt. Ltd.</strong>
  </div>
</footer>

    </div>
  );
}