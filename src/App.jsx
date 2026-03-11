import React from "react";
import { useState, useEffect } from "react";
import "./App.css";
import { FaSearch, FaUser, FaPhone } from "react-icons/fa";

export default function App() {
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

  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % cities.length);
    }, 2000);   // 2 sec me change

    return () => clearInterval(interval);
  }, []);



  return (
    <div className="page">


       <section className="hero">
        <div className="overlay">

          <div className="hero-left">

            <h1>
              Trip to <span className="city">{cities[index]}</span>
            </h1>

            <h2>Wander | Travel | Connect | Repeat</h2>

            <p>Where Adventure meets Community</p>

            <p className="hash">#travelerforlife</p>

          </div>

        </div>
      </section>
       
<header className="navbar">
  <div className="nav-container">

    {/* LOGO */}
    <div className="logo">MyTravel</div>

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

  <a className="call-btn" href="tel:+919876543210">
    <FaPhone />
  </a>

  <button className="icon-btn">
    <FaSearch />
  </button>

  <button className="icon-btn">
    <FaUser />
  </button>

</div>

  </div>
</header>


      {/* HERO */}
      <section className="hero">
        <div className="overlay">
          <h1>Manali Tour Package</h1>
          <p>Experience Snow, Mountains & Adventure</p>
          <button className="cta">Get Best Deal</button>
        </div>
      </section>

      {/* MAIN CONTENT */}
      <div className="container">

        {/* LEFT CONTENT */}
        <div className="left">

          {/* OVERVIEW */}
          <section className="box">
            <h2>Manali Tour Overview</h2>
            <p>
              Manali is one of India’s most popular hill stations, surrounded by
              snow-covered mountains, lush valleys, and thrilling adventure
              spots. This package is ideal for couples, families, and friends.
            </p>
          </section>

          {/* ITINERARY */}
          <section className="box">
            <h2>Tour Itinerary</h2>

            <details open>
              <summary>Day 1 – Delhi to Manali</summary>
              <p>Evening departure from Delhi via Volvo. Overnight journey.</p>
            </details>

            <details>
              <summary>Day 2 – Manali Local Sightseeing</summary>
              <p>
                Visit Hadimba Temple, Vashisht Kund, Tibetan Monastery, Mall Road.
              </p>
            </details>

            <details>
              <summary>Day 3 – Solang Valley & Snow Point</summary>
              <p>
                Enjoy snow activities, ropeway, paragliding (optional).
              </p>
            </details>

            <details>
              <summary>Day 4 – Kullu & Manikaran</summary>
              <p>
                River rafting point, shawl factory, Manikaran Sahib.
              </p>
            </details>

            <details>
              <summary>Day 5 – Return to Delhi</summary>
              <p>Morning checkout and return journey.</p>
            </details>
          </section>

          {/* INCLUSIONS */}
          <section className="box two-col">
            <div>
              <h3>Inclusions</h3>
              <ul>
                <li>Volvo Bus (Delhi–Manali–Delhi)</li>
                <li>Hotel accommodation</li>
                <li>Breakfast & Dinner</li>
                <li>All sightseeing by cab</li>
                <li>Pickup & drop</li>
              </ul>
            </div>

            <div>
              <h3>Exclusions</h3>
              <ul>
                <li>Rohtang Pass permit</li>
                <li>Personal expenses</li>
                <li>Adventure activities</li>
                <li>Any meals not mentioned</li>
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

        {/* RIGHT SIDEBAR */}
        <div className="right">

          {/* PRICE BOX */}
          <div className="price-box">
            <h3>Starting Price</h3>
            <h1>₹6,999</h1>
            <p>Per Person</p>
            <button>Book Now</button>
          </div>

          {/* ENQUIRY FORM */}
          <div className="enquiry">
            <h3>Quick Enquiry</h3>
            <input placeholder="Name" />
            <input placeholder="Email" />
            <input placeholder="Phone" />
            <textarea placeholder="Message" />
            <button>Submit</button>
          </div>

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
      <p>Office - Delhi | Manali | Srinagar</p>
      <p>Address - Lajpat Nagar-4, New Delhi-110024</p>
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