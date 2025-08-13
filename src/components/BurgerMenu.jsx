import { Button, DialogTrigger, Modal, Dialog, Heading } from 'react-aria-components'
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
  return (
    <div className="burger-menu">
      <div className="menu-grid">
        {burgers.map((burger) => (
          <DialogTrigger key={burger.id}>
            <div className={`burger-card ${burger.popular ? 'popular' : ''}`}>
              {burger.popular && <div className="popular-badge">Popular!</div>}
              <div className="burger-emoji">{burger.image}</div>
              <h3 className="burger-name">{burger.name}</h3>
              <p className="burger-description">{burger.description}</p>
              <div className="burger-price">{burger.price}</div>
              <Button className="add-to-cart-btn">Add to Cart</Button>
            </div>
            <Modal isDismissable>
              <Dialog>
                {({ close }) => (
                  <div className="burger-modal">
                    <Button className="close-modal" onPress={close}>×</Button>
                    <div className="modal-burger-emoji">{burger.image}</div>
                    <Heading className="modal-burger-name">{burger.name}</Heading>
                    <p className="modal-description">{burger.description}</p>
                    <div className="modal-price">{burger.price}</div>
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
                    <Button className="modal-add-to-cart" onPress={close}>Add to Cart</Button>
                  </div>
                )}
              </Dialog>
            </Modal>
          </DialogTrigger>
        ))}
      </div>
    </div>
  )
}

export default BurgerMenu