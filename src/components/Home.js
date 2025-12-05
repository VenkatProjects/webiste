import React from 'react';
import { Link } from 'react-router-dom';

const Home = () => (
  <section className="hero container">
    <div className="hero-left card">
      <h1 className="contact-title">Deliciously crafted treats</h1>
      <p className="lead">Experience the best of pastry perfection</p>
      <div style={{marginTop:16}}>
        <Link to="/menu" className="btn">Menu</Link>
      </div>
    </div>
    <div className="hero-right">
      <div className="card">
        <h3>Our Promise</h3>
        <p className="text-muted">Fresh ingredients, artisan techniques, and a passion for pastries.</p>
      </div>
    </div>
  </section>
);

export default Home;