import React from "react";
import { Link } from "react-router-dom";
import { FaFacebookF, FaTwitter, FaInstagram } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-midnight-muted text-white py-12 px-6 md:px-12 border-t border-white/5">
      <div className="container mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 text-center sm:text-left">
        <div className="flex flex-col gap-4 items-center sm:items-start">
          <h2 className="text-3xl sm:text-4xl font-display font-semibold">
            <span className="bg-gradient-to-r from-primary via-accent to-white bg-clip-text text-transparent">
              Mayuri
            </span>
            <span className="text-white/70 ml-2">Eats</span>
          </h2>
          <p className="text-white/60 text-sm sm:text-base">
            An online platform providing ease in ordering food for students.
          </p>
        </div>

        <div className="flex flex-col items-center sm:items-start">
          <h3 className="text-lg sm:text-xl font-semibold text-primary mb-3 uppercase tracking-wide">
            Our Menu
          </h3>
          <div className="grid grid-cols-2 sm:grid-cols-2 gap-3 text-sm sm:text-base">
            {[
              "Tea/Coffee",
              "Mocktail",
              "Shake",
              "Chhat",
              "Lassi",
              "Samosa",
              "Momos/Rolls",
              "MRP Items",
              "Break Items",
              "Combos",
              "South Indian",
              "Sweets",
            ].map((item) => (
              <Link
                key={item}
                to="/menu"
                className="text-white/60 hover:text-primary transition duration-200"
              >
                {item}
              </Link>
            ))}
          </div>
        </div>

        <div className="flex flex-col items-center sm:items-start">
          <h3 className="text-lg sm:text-xl font-semibold text-primary mb-3 uppercase tracking-wide">
            Quick Links
          </h3>
          <div className="flex flex-col gap-2 text-sm sm:text-base">
            <Link to="/about" className="text-white/60 hover:text-primary transition duration-200">
              About Us
            </Link>
            <Link to="/contact" className="text-white/60 hover:text-primary transition.duration-200">
              Contact
            </Link>
            <Link to="/faq" className="text-white/60 hover:text-primary transition duration-200">
              FAQs
            </Link>
          </div>
        </div>

        <div className="flex flex-col items-center sm:items-start gap-4">
          <div>
            <h3 className="text-lg sm:text-xl font-semibold text-primary mb-3 uppercase tracking-wide">
              Contact Us
            </h3>
            <p className="text-white/60 text-sm sm:text-base">📧 support@mayurionline.com</p>
            <p className="text-white/60 text-sm sm:text-base">📞 +91 98765 43210</p>
          </div>

          <div>
            <h3 className="text-lg sm:text-xl font-semibold text-primary mb-3 uppercase tracking-wide">
              Follow Us
            </h3>
            <div className="flex justify-center sm:justify-start gap-6">
              <a href="#" className="text-white/50 hover:text-primary text-xl sm:text-2xl">
                <FaFacebookF />
              </a>
              <a href="#" className="text-white/50 hover:text-primary text-xl sm:text-2xl">
                <FaTwitter />
              </a>
              <a href="#" className="text-white/50 hover:text-primary text-xl sm:text-2xl">
                <FaInstagram />
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-10 text-center text-white/40 text-xs sm:text-sm border-t border-white/5 pt-4">
        &copy; {new Date().getFullYear()} <span className="text-primary">Mayuri Eats</span>. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
