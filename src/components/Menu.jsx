import "./Menu.css";
import { motion } from "framer-motion";

import cappuccino from "../assets/images/Cappuccino.jpg";
import latte from "../assets/images/latte.jpg";
import mocha from "../assets/images/mocha.jpg";
import brownie from "../assets/images/brownie.jpg";
import cheesecake from "../assets/images/cheesecake.jpg";

function Menu() {
  const menuItems = [
    { name: "Cappuccino", price: "₹180", image: cappuccino },
    { name: "Latte", price: "₹200", image: latte },
    { name: "Mocha", price: "₹220", image: mocha },
    { name: "Chocolate Brownie", price: "₹180", image: brownie },
    { name: "Cheesecake", price: "₹220", image: cheesecake },
  ];

  return (
    <motion.section
      id="menu"
      className="menu"
      initial={{ opacity: 0, y: 80 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 1 }}
      viewport={{ once: true }}
    >
      <h2>Our Menu</h2>

      <div className="menu-grid">
        {menuItems.map((item, index) => (
          <motion.div
            className="menu-card"
            key={index}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: index * 0.15 }}
            viewport={{ once: true }}
          >
            <img src={item.image} alt={item.name} />
            <h3>{item.name}</h3>
            <p>{item.price}</p>
          </motion.div>
        ))}
      </div>
    </motion.section>
  );
}

export default Menu;