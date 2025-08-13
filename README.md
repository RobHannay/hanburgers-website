# 🍔 Hanburgers Website

A modern, responsive burger ordering website built with React and Vite, featuring beautiful animations and iframe order form functionality.

## ✨ Features

- **Modern Design**: Beautiful gradients, smooth animations, and responsive layout
- **Interactive Menu**: Clickable burger cards with detailed modal views
- **Order Form**: Complete order form with form validation and success states
- **Iframe Support**: Embeddable order form for use in other websites
- **Cool Animations**: Bouncing logo, floating elements, and smooth transitions
- **Mobile Responsive**: Optimized for all device sizes

## 🚀 Quick Start

1. **Install dependencies:**
   ```bash
   pnpm install
   ```

2. **Start development server:**
   ```bash
   pnpm dev
   ```

3. **Build for production:**
   ```bash
   pnpm build
   ```

4. **Preview production build:**
   ```bash
   pnpm preview
   ```

## 📦 Project Structure

```
src/
├── components/
│   ├── Logo.jsx           # SVG burger logo component
│   ├── BurgerMenu.jsx     # Interactive burger menu
│   ├── BurgerMenu.css     # Menu styling
│   ├── OrderForm.jsx      # Main order form component
│   ├── OrderForm.css      # Form styling
│   ├── IframeForm.jsx     # Iframe demo component
│   └── IframeForm.css     # Iframe styling
├── App.jsx                # Main app component
├── App.css                # Global styles
└── main.jsx               # Entry point

public/
└── order-form.html        # Standalone iframe form
```

## 🖼️ Iframe Integration

The order form can be embedded in any website using an iframe:

```html
<iframe 
  src="https://your-hanburgers-site.netlify.app/order-form" 
  width="100%" 
  height="600" 
  frameborder="0">
</iframe>
```

## 🎨 Components

### Logo
Custom SVG burger logo with layers for bun, lettuce, tomato, cheese, and patty.

### BurgerMenu
Interactive grid of burger cards with:
- Popular badges for featured items
- Floating animations
- Modal popups with detailed views
- Add to cart functionality

### OrderForm
Complete order form with:
- Personal information fields
- Delivery address
- Burger selection
- Payment method options
- Form validation
- Success confirmation

### IframeForm
Demonstrates iframe embedding with:
- Standalone order form
- Cross-window communication
- Responsive design
- Easy integration guide

## 🚀 Deployment

This project is optimized for Netlify deployment:

1. Push to GitHub
2. Connect to Netlify
3. Build command: `pnpm build`
4. Publish directory: `dist`

The `netlify.toml` file is included with proper configuration.

## 🛠️ Technologies

- **React 19** - UI framework
- **Vite** - Build tool and dev server  
- **CSS3** - Styling with gradients and animations
- **HTML5** - Semantic markup
- **JavaScript ES6+** - Modern JavaScript features

## 🎭 Features Showcase

- **Gradient Backgrounds**: Beautiful color transitions
- **Smooth Animations**: CSS keyframes for engaging UX
- **Interactive Elements**: Hover effects and button animations
- **Responsive Grid**: Mobile-first design approach
- **Form Validation**: Client-side validation with visual feedback
- **Modal Systems**: Overlay modals for detailed views
- **Cross-frame Communication**: PostMessage API for iframe integration

## 📱 Responsive Design

Fully responsive design that works on:
- Desktop computers
- Tablets
- Mobile phones
- Small screens (320px+)

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is open source and available under the MIT License.
