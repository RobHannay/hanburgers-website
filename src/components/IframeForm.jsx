import { useRef } from 'react'
import { Button, DialogTrigger, Modal, Dialog, Heading } from 'react-aria-components'
import './IframeForm.css'

const IframeForm = () => {
  const iframeRef = useRef(null)

  const createFormHTML = () => {
    return `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Hanburgers Order Form</title>
    <style>
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }
        
        body {
            font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            min-height: 100vh;
            padding: 20px;
        }
        
        .iframe-container {
            background: white;
            border-radius: 20px;
            padding: 2rem;
            max-width: 600px;
            margin: 0 auto;
            box-shadow: 0 20px 40px rgba(0,0,0,0.1);
        }
        
        .form-title {
            font-size: 2.5rem;
            text-align: center;
            margin-bottom: 0.5rem;
            background: linear-gradient(45deg, #ff6b6b, #feca57);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
            background-clip: text;
        }
        
        .form-subtitle {
            text-align: center;
            color: #666;
            margin-bottom: 2rem;
            font-size: 1.1rem;
        }
        
        .order-form {
            display: flex;
            flex-direction: column;
            gap: 1.5rem;
        }
        
        .form-group {
            display: flex;
            flex-direction: column;
        }
        
        .form-group label {
            font-weight: 600;
            color: #333;
            margin-bottom: 0.5rem;
            font-size: 0.9rem;
        }
        
        .form-group input,
        .form-group select,
        .form-group textarea {
            padding: 0.75rem;
            border: 2px solid #ddd;
            border-radius: 10px;
            font-size: 1rem;
            transition: all 0.3s ease;
            background: white;
        }
        
        .form-group input:focus,
        .form-group select:focus,
        .form-group textarea:focus {
            outline: none;
            border-color: #ff6b6b;
            box-shadow: 0 0 0 3px rgba(255, 107, 107, 0.1);
        }
        
        .form-row {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 1rem;
        }
        
        .submit-btn {
            background: linear-gradient(45deg, #ff6b6b, #feca57);
            color: white;
            border: none;
            padding: 1rem 2rem;
            font-size: 1.2rem;
            font-weight: 600;
            border-radius: 50px;
            cursor: pointer;
            transition: all 0.3s ease;
            margin-top: 1rem;
        }
        
        .submit-btn:hover {
            background: linear-gradient(45deg, #ff5252, #ffb300);
            transform: translateY(-2px);
            box-shadow: 0 10px 20px rgba(255, 107, 107, 0.3);
        }
        
        @media (max-width: 768px) {
            .form-row {
                grid-template-columns: 1fr;
            }
            
            .iframe-container {
                padding: 1rem;
                margin: 10px;
            }
            
            .form-title {
                font-size: 2rem;
            }
        }
    </style>
</head>
<body>
    <div class="iframe-container">
        <h2 class="form-title">🍔 Quick Order</h2>
        <p class="form-subtitle">Order your favorite Hanburger now!</p>
        
        <form class="order-form" onsubmit="handleSubmit(event)">
            <div class="form-row">
                <div class="form-group">
                    <label for="name">Name *</label>
                    <input type="text" id="name" name="name" required placeholder="Your Name">
                </div>
                <div class="form-group">
                    <label for="phone">Phone *</label>
                    <input type="tel" id="phone" name="phone" required placeholder="(555) 123-4567">
                </div>
            </div>
            
            <div class="form-group">
                <label for="email">Email *</label>
                <input type="email" id="email" name="email" required placeholder="your@email.com">
            </div>
            
            <div class="form-group">
                <label for="address">Delivery Address *</label>
                <input type="text" id="address" name="address" required placeholder="123 Main St, City, ZIP">
            </div>
            
            <div class="form-row">
                <div class="form-group">
                    <label for="burger">Select Burger *</label>
                    <select id="burger" name="burger" required>
                        <option value="">Choose a burger...</option>
                        <option value="classic">The Classic Han - $12.99</option>
                        <option value="bbq">BBQ Beast - $16.99</option>
                        <option value="veggie">Veggie Delight - $13.99</option>
                        <option value="spicy">Spicy Fire - $14.99</option>
                        <option value="truffle">Truffle Luxury - $19.99</option>
                        <option value="breakfast">Breakfast Burger - $15.99</option>
                    </select>
                </div>
                <div class="form-group">
                    <label for="quantity">Quantity</label>
                    <select id="quantity" name="quantity">
                        <option value="1">1</option>
                        <option value="2">2</option>
                        <option value="3">3</option>
                        <option value="4">4</option>
                        <option value="5">5</option>
                    </select>
                </div>
            </div>
            
            <div class="form-group">
                <label for="notes">Special Instructions</label>
                <textarea id="notes" name="notes" rows="3" placeholder="Any special requests?"></textarea>
            </div>
            
            <button type="submit" class="submit-btn">
                🍔 Place Order Now
            </button>
        </form>
        
        <div id="success-message" style="display: none; text-align: center; padding: 2rem;">
            <div style="font-size: 3rem; margin-bottom: 1rem;">🎉</div>
            <h3 style="color: #28a745; margin-bottom: 1rem;">Order Placed Successfully!</h3>
            <p style="color: #666;">Thank you! Your delicious burger will be delivered in 25-30 minutes.</p>
        </div>
    </div>
    
    <script>
        function handleSubmit(event) {
            event.preventDefault();
            
            // Hide form and show success message
            document.querySelector('.order-form').style.display = 'none';
            document.querySelector('.form-subtitle').style.display = 'none';
            document.getElementById('success-message').style.display = 'block';
            
            // Send message to parent window if in iframe
            if (window.parent !== window) {
                window.parent.postMessage({
                    type: 'orderSubmitted',
                    data: {
                        name: document.getElementById('name').value,
                        burger: document.getElementById('burger').value
                    }
                }, '*');
            }
        }
    </script>
</body>
</html>
    `
  }

  return (
    <div className="iframe-form-container">
      <div className="iframe-demo">
        <Heading className="iframe-title">🖼️ Iframe Order Form Demo</Heading>
        <p>This demonstrates how the order form can be embedded as an iframe in any website.</p>
        
        <DialogTrigger>
          <Button className="show-iframe-btn">
            Open Iframe Form
          </Button>
          <Modal isDismissable>
            <Dialog>
              {({ close }) => (
                <div className="iframe-modal-content">
                  <Button className="close-iframe" onPress={close}>
                    ×
                  </Button>
                  <iframe
                    ref={iframeRef}
                    title="Hanburgers Order Form"
                    className="order-iframe"
                    srcDoc={createFormHTML()}
                    width="100%"
                    height="600"
                    frameBorder="0"
                  />
                </div>
              )}
            </Dialog>
          </Modal>
        </DialogTrigger>
      </div>
      
      <div className="iframe-info">
        <h4>📋 How to Embed</h4>
        <p>Copy this iframe code to embed the order form on your website:</p>
        <code className="iframe-code">
          {`<iframe 
  src="https://hanburgers.netlify.app/order-form" 
  width="100%" 
  height="600" 
  frameborder="0">
</iframe>`}
        </code>
      </div>
    </div>
  )
}

export default IframeForm