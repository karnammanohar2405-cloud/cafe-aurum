import "./Navbar.css";
function Navbar() {
  return (
    <nav>
      <h2>Cafe Aurum</h2>

      <ul>
        <li><a className="but" href="#home">
          Home
        </a></li>
        <li><a className="but" href="#about">
          About
        </a></li>
        <li><a className="but" href="#menu">
          Menu
        </a></li>
        <li><a className="but" href="#gallery">
          Gallery
        </a></li>
        <li><a className="but" href="#contact">
          Contact
        </a></li>
      </ul>
    </nav>
  );
}

export default Navbar;