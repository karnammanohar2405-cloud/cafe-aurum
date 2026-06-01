import "./About.css";
import aboutImg from "../assets/images/cofe.jpg";
import { motion } from "framer-motion";

function About() {
  return (
    <motion.section
      id="about"
      className="about"
      initial={{ opacity: 0, y: 80 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{
        duration: 1.2,
        ease: "easeOut",
      }}
    >
      <h2 className="mobile-title">Our Story</h2>

      <div className="about-image">
        <img src={aboutImg} alt="Cafe Aurum" />
      </div>

      <div className="about-content">
        <h2 className="desktop-title">Our Story</h2>

        <p>
          At Café Aurum, coffee is more than a beverage—it is an
          experience crafted with passion and precision.
        </p>

        <p>
          From carefully sourced beans to handcrafted drinks,
          every detail is designed to create memorable moments
          for our guests.
        </p>

        <div className="stats">
          <div>10+ Years</div>
          <div>50+ Signature Drinks</div>
          <div>25K+ Happy Guests</div>
          <div>100% Premium Beans</div>
        </div>

        <button className="about-btn">
          Learn More
        </button>
      </div>
    </motion.section>
  );
}

export default About;