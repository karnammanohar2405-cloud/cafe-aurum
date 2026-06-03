import "./Hero.css";
import cafeBg from "../assets/images/cafe.jpg";

function Hero() {
  return (
    <section
    id="home"  
    className="hero"
     
    >
      <div className="hero-content">
        <h1>Crafted Coffee. Timeless Experiences.</h1>
        <p>Discover handcrafted coffee and luxury ambience.</p>
       <br></br> <br></br><a href="#menu" className="gold-btn">Explore Menu</a>
      </div>
    </section>
  );
}

export default Hero;