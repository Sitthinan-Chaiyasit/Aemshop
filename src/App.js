import React from 'react';
import './App.css';

function App() {
  return (
    <div className="App">
      <header className="header">
        <div className="container">
          <h1 className="logo">My Clothing Store</h1>
          <nav className="nav">
            <a href="#home">Home</a>
            <a href="#products">Products</a>
            <a href="#about">About</a>
            <a href="#contact">Contact</a>
          </nav>
        </div>
      </header>

      <main>
        <section id="home" className="hero">
          <div className="container">
            <h2>Welcome to My Clothing Store</h2>
            <p>Discover the latest fashion trends</p>
            <button className="btn">Shop Now</button>
          </div>
        </section>

        <section id="products" className="products">
          <div className="container">
            <h2>Featured Products</h2>
            <div className="product-grid">
              <div className="product-card">
                <img src="https://via.placeholder.com/300x200" alt="Product 1" />
                <h3>T-Shirt</h3>
                <p>$20.00</p>
                <button className="btn">Add to Cart</button>
              </div>
              <div className="product-card">
                <img src="https://via.placeholder.com/300x200" alt="Product 2" />
                <h3>Jeans</h3>
                <p>$50.00</p>
                <button className="btn">Add to Cart</button>
              </div>
              <div className="product-card">
                <img src="https://via.placeholder.com/300x200" alt="Product 3" />
                <h3>Jacket</h3>
                <p>$80.00</p>
                <button className="btn">Add to Cart</button>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container">
          <p>&copy; 2026 My Clothing Store. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}

export default App;
