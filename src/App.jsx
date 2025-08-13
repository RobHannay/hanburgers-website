import { useState } from 'react'
import Logo from './components/Logo'
import BurgerMenu from './components/BurgerMenu'
import OrderForm from './components/OrderForm'
import IframeForm from './components/IframeForm'
import './App.css'

function App() {
  const [showOrderForm, setShowOrderForm] = useState(false)

  return (
    <div className="app">
      <header className="hero">
        <div className="hero-content">
          <Logo size={150} className="logo-bounce" />
          <h1 className="title">Hanburgers</h1>
          <p className="subtitle">Gourmet burgers crafted with love</p>
          <button 
            className="cta-button"
            onClick={() => setShowOrderForm(true)}
          >
            Order Now
          </button>
        </div>
        <div className="hero-bg"></div>
      </header>

      <main>
        <section className="menu-section">
          <h2>Our Delicious Menu</h2>
          <BurgerMenu />
        </section>

        <section className="about-section">
          <div className="about-content">
            <h2>Why Choose Hanburgers?</h2>
            <div className="features">
              <div className="feature">
                <span className="feature-icon">🥩</span>
                <h3>Premium Ingredients</h3>
                <p>Fresh, locally-sourced beef and organic vegetables</p>
              </div>
              <div className="feature">
                <span className="feature-icon">👨‍🍳</span>
                <h3>Expert Chefs</h3>
                <p>Handcrafted by culinary professionals</p>
              </div>
              <div className="feature">
                <span className="feature-icon">🚚</span>
                <h3>Fast Delivery</h3>
                <p>Hot and fresh to your door in 30 minutes</p>
              </div>
            </div>
          </div>
        </section>

        <section className="iframe-section">
          <IframeForm />
        </section>
      </main>

      <footer>
        <p>&copy; 2024 Hanburgers. All rights reserved.</p>
      </footer>

      {showOrderForm && (
        <div className="modal-overlay" onClick={() => setShowOrderForm(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button 
              className="close-button"
              onClick={() => setShowOrderForm(false)}
            >
              ×
            </button>
            <OrderForm />
          </div>
        </div>
      )}
    </div>
  )
}

export default App
