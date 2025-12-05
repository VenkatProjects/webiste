import React from 'react';
import { Link } from 'react-router-dom';

const Navbar = () => (
  <nav className="nav container">
    <Link to="/">Home</Link>
    <Link to="/about">About</Link>
    <Link to="/menu">Menu</Link>
    <Link to="/contact">Contact</Link>
  </nav>
);

export default Navbar;