import React from 'react';
import logo from './images/logo.png'

const Header = () => (
  <header className="header container">
    <a className="brand" href="/">
      <div className="logo">
        <img src={logo} alt="Bakery Logo" style={{width:28,height:28}} />
      </div>
      <h1>Fresh Bakes Bakery</h1>
    </a>
  </header>
);

export default Header;