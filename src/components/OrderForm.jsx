import { useState } from 'react'
import { Button, Form, TextField, Label, Input, TextArea, Select, SelectValue, ListBox, ListBoxItem } from 'react-aria-components'
import './OrderForm.css'

const OrderForm = ({ onClose }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    zipCode: '',
    burgerSelection: '',
    quantity: 1,
    specialInstructions: '',
    paymentMethod: 'card'
  })

  const [isSubmitted, setIsSubmitted] = useState(false)

  const burgerOptions = [
    { value: 'classic-han', label: 'The Classic Han - $12.99' },
    { value: 'bbq-beast', label: 'BBQ Beast - $16.99' },
    { value: 'veggie-delight', label: 'Veggie Delight - $13.99' },
    { value: 'spicy-fire', label: 'Spicy Fire - $14.99' },
    { value: 'truffle-luxury', label: 'Truffle Luxury - $19.99' },
    { value: 'breakfast-burger', label: 'Breakfast Burger - $15.99' }
  ]

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setIsSubmitted(true)
  }

  if (isSubmitted) {
    return (
      <div className="order-success">
        <div className="success-icon">🎉</div>
        <h2>Order Confirmed!</h2>
        <p>Thank you, {formData.name}! Your delicious burger is on its way.</p>
        <div className="order-details">
          <p><strong>Estimated Delivery:</strong> 25-30 minutes</p>
          <p><strong>Order Total:</strong> ${(parseFloat(formData.quantity) * 14.99).toFixed(2)}</p>
        </div>
        <Button 
          className="track-order-btn"
          onPress={() => {
            alert('Order tracking coming soon!')
            onClose?.()
          }}
        >
          Track Your Order
        </Button>
      </div>
    )
  }

  return (
    <div className="order-form-container">
      <h2 className="form-title">Order Your Hanburger</h2>
      <p className="form-subtitle">Fill out the details below and we'll deliver hot & fresh to your door!</p>
      
      <form className="order-form" onSubmit={handleSubmit}>
        {/* Personal Information */}
        <div className="form-section">
          <h3>Personal Information</h3>
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="name">Full Name *</label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                required
                placeholder="John Doe"
              />
            </div>
            <div className="form-group">
              <label htmlFor="email">Email *</label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                required
                placeholder="john@example.com"
              />
            </div>
          </div>
          <div className="form-group">
            <label htmlFor="phone">Phone Number *</label>
            <input
              type="tel"
              id="phone"
              name="phone"
              value={formData.phone}
              onChange={handleInputChange}
              required
              placeholder="(555) 123-4567"
            />
          </div>
        </div>

        {/* Delivery Address */}
        <div className="form-section">
          <h3>Delivery Address</h3>
          <div className="form-group">
            <label htmlFor="address">Street Address *</label>
            <input
              type="text"
              id="address"
              name="address"
              value={formData.address}
              onChange={handleInputChange}
              required
              placeholder="123 Main Street"
            />
          </div>
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="city">City *</label>
              <input
                type="text"
                id="city"
                name="city"
                value={formData.city}
                onChange={handleInputChange}
                required
                placeholder="San Francisco"
              />
            </div>
            <div className="form-group">
              <label htmlFor="zipCode">Zip Code *</label>
              <input
                type="text"
                id="zipCode"
                name="zipCode"
                value={formData.zipCode}
                onChange={handleInputChange}
                required
                placeholder="94102"
              />
            </div>
          </div>
        </div>

        {/* Order Details */}
        <div className="form-section">
          <h3>Order Details</h3>
          <div className="form-group">
            <label htmlFor="burgerSelection">Select Your Burger *</label>
            <select
              id="burgerSelection"
              name="burgerSelection"
              value={formData.burgerSelection}
              onChange={handleInputChange}
              required
            >
              <option value="">Choose a burger...</option>
              {burgerOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>
          <div className="form-group">
            <label htmlFor="quantity">Quantity</label>
            <select
              id="quantity"
              name="quantity"
              value={formData.quantity}
              onChange={handleInputChange}
            >
              <option value="1">1</option>
              <option value="2">2</option>
              <option value="3">3</option>
              <option value="4">4</option>
              <option value="5">5</option>
            </select>
          </div>
          <div className="form-group">
            <label htmlFor="specialInstructions">Special Instructions</label>
            <textarea
              id="specialInstructions"
              name="specialInstructions"
              value={formData.specialInstructions}
              onChange={handleInputChange}
              rows="3"
              placeholder="Any special requests? (e.g., no onions, extra sauce)"
            />
          </div>
        </div>

        {/* Payment Method */}
        <div className="form-section">
          <h3>Payment Method</h3>
          <div className="payment-options">
            <label className="radio-option">
              <input
                type="radio"
                name="paymentMethod"
                value="card"
                checked={formData.paymentMethod === 'card'}
                onChange={handleInputChange}
              />
              <span className="radio-custom"></span>
              Credit/Debit Card 💳
            </label>
            <label className="radio-option">
              <input
                type="radio"
                name="paymentMethod"
                value="cash"
                checked={formData.paymentMethod === 'cash'}
                onChange={handleInputChange}
              />
              <span className="radio-custom"></span>
              Cash on Delivery 💵
            </label>
          </div>
        </div>

        <Button type="submit" className="submit-order-btn">
          🍔 Place Order - $14.99
        </Button>
      </form>
    </div>
  )
}

export default OrderForm