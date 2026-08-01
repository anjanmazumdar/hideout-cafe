"use client";

import { FaFacebookF, FaInstagram, FaMapMarkerAlt } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-container">

        <div className="footer-box">
          <h2>The HideOut Café</h2>
          <p>
            A perfect place to enjoy delicious food, refreshing coffee and
            unforgettable moments with your loved ones.
          </p>
        </div>

        <div className="footer-box">
          <h3>Quick Links</h3>
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#menu">Menu</a>
          <a href="#gallery">Gallery</a>
          <a href="#contact">Contact</a>
        </div>

        <div className="footer-box">
          <h3>Follow Us</h3>

         <div className="social-icons">
  <a
    href="https://www.instagram.com/hideoutcafeguwahati"
    target="_blank"
    rel="noopener noreferrer"
    aria-label="Instagram"
  >
    <FaInstagram />
  </a>

  <a
    href="https://www.zomato.com/guwahati/the-hideout-cafe-hengerabari"
    target="_blank"
    rel="noopener noreferrer"
    aria-label="Zomato Location"
  >
    <FaMapMarkerAlt />
  </a>

  <a
    href="#"
    aria-label="Facebook"
  >
    <FaFacebookF />
  </a>
</div>

          <p className="copyright">
            © 2026 The HideOut Café. All Rights Reserved.
          </p>

          <p className="developer-credit">
            Website designed &amp; developed by <span>Anjan Mazumdar</span>
          </p>

        </div>

      </div>
    </footer>
  );
}