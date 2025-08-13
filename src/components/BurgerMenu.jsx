import { useState } from 'react'
import './BurgerMenu.css'

const burgers = [
  {
    id: 1,
    name: "The Classic Han",
    description: "Juicy beef patty, lettuce, tomato, onion, pickles, and our secret sauce",
    price: "$12.99",
    image: "🍔",
    popular: true
  },
  {
    id: 2,
    name: "BBQ Beast",
    description: "Double beef patty with BBQ sauce, bacon, caramelized onions, and cheddar",
    price: "$16.99",
    image: "🥩",
    popular: false
  },
  {
    id: 3,
    name: "Veggie Delight",
    description: "Plant-based patty with avocado, sprouts, tomato, and tahini sauce",
    price: "$13.99",
    image: "🥬",
    popular: false
  },
  {
    id: 4,
    name: "Spicy Fire",
    description: "Beef patty with jalapeños, pepper jack cheese, spicy mayo, and hot sauce",
    price: "$14.99",
    image: "🌶️",
    popular: true
  },
  {
    id: 5,
    name: "Truffle Luxury",
    description: "Premium beef with truffle aioli, arugula, and aged gruyere",
    price: "$19.99",
    image: "🍄",
    popular: false
  },
  {
    id: 6,
    name: "Breakfast Burger",
    description: "Beef patty with fried egg, bacon, hash browns, and hollandaise",
    price: "$15.99",
    image: "🍳",
    popular: true
  }
]

const BurgerMenu = () => {
  const [selectedBurger, setSelectedBurger] = useState(null)

  return (
    <div className="burger-menu">
      <div className="menu-grid">
        {burgers.map((burger) => (
          <div 
            key={burger.id} 
            className={`burger-card ${burger.popular ? 'popular' : ''}`}
            onClick={() => setSelectedBurger(burger)}
          >
            {burger.popular && <div className="popular-badge">Popular!</div>}
            <div className="burger-emoji">{burger.image}</div>
            <h3 className="burger-name">{burger.name}</h3>
            <p className="burger-description">{burger.description}</p>
            <div className="burger-price">{burger.price}</div>
            <button className="add-to-cart-btn">Add to Cart</button>
          </div>
        ))}
      </div>

      {selectedBurger && (
        <div className="burger-modal-overlay" onClick={() => setSelectedBurger(null)}>
          <div className="burger-modal" onClick={(e) => e.stopPropagation()}>
            <button className="close-modal" onClick={() => setSelectedBurger(null)}>×</button>
            <div className="modal-burger-emoji">{selectedBurger.image}</div>
            <h2>{selectedBurger.name}</h2>
            <p className="modal-description">{selectedBurger.description}</p>
            <div className="modal-price">{selectedBurger.price}</div>
            <div className="quantity-selector">
              <label htmlFor="quantity">Quantity:</label>
              <select id="quantity">
                <option value="1">1</option>
                <option value="2">2</option>
                <option value="3">3</option>
                <option value="4">4</option>
                <option value="5">5</option>
              </select>
            </div>
            <button className="modal-add-to-cart">Add to Cart</button>
          </div>
        </div>
      )}
    </div>
  )
}

export default BurgerMenu