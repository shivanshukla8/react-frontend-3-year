

import { Mail, Phone, MapPin } from "lucide-react";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">

        <div className="footer-logo">
          <h2>Mywoods</h2>
          <p>
            Sourcing the world's finest sustainable timbers, exotic hardwoods, and premium construction logs for architectural and manufacturing excellence.
          </p>
        </div>

        <div className="footer-links">
          <h3>Quick Links</h3>
          <a href="/">Home</a>
          <a href="/woods">Wood Catalog</a>
          <a href="/about">About Our Forestry</a>
          <a href="/contact">Get in Touch</a>
        </div>

        <div className="footer-contact">
          <h3>Contact Details</h3>
          <p><Mail size={16} /> sales@mywoods.com</p>
          <p><Phone size={16} /> +91 98765 43210</p>
          <p><MapPin size={16} /> Sector 62, Noida, UP, India</p>
        </div>

      </div>

      <div className="footer-bottom">
        © {new Date().getFullYear()} Mywoods Timber Merchants. All Rights Reserved.
      </div>
    </footer>
  );
}

export default Footer;