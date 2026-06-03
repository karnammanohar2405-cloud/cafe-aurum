import Menu from "./components/Menu";
import "./App.css";
import { motion } from "framer-motion";
import About from "./components/About";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import cafeBg from  "./assets/images/cafe.jpg";
function App() {
  return (
    <div
      className="app"
      style={{
        backgroundImage: `url(${cafeBg})`,
      }}
    >
      <Navbar />
      <Hero />
      <About />
      <Menu />
    </div>
  );
}

export default App;