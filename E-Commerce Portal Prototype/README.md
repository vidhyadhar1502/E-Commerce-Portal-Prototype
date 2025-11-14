# 🛍️ ShopProto - E-Commerce Portal Prototype

A modern, fully functional e-commerce web application built with vanilla HTML, CSS, and JavaScript. Perfect for learning web development or as a starting point for a real e-commerce project.

## ✨ Features

### 🏪 Product Management
- Browse a catalog of featured products
- View product details including name, price, and images
- Add products to cart
- Add/remove items from wishlist
- Image fallback support for missing images

### 👤 User Authentication
- User registration with validation
- Secure login system
- User logout functionality
- Session management with local state
- Email uniqueness checking

### 📦 Order Management
- View order history
- Track order status (Delivered, In Transit, etc.)
- Detailed order information display
- Multiple orders support

### ⭐ Review System
- Submit product reviews with ratings
- View all customer reviews
- 5-star rating system
- Date tracking for reviews
- Review validation

### 💬 Customer Support
- Contact support form
- Support ticket submission
- View all support messages
- Contact information display (Email, Phone, Live Chat)

### ❤️ Wishlist Feature
- Add products to wishlist
- View saved items
- Remove items from wishlist
- Price information for wishlist items

## 🚀 Getting Started

### Prerequisites
- Any modern web browser (Chrome, Firefox, Safari, Edge)
- No server or build tools required

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/shopproto.git
   cd shopproto
   ```

2. **Add product images**
   Create an `image/` folder in the project root and add these images:
   - `wireless_headphone.jpg` (200x140px recommended)
   - `smart_watch.jpg` (200x140px recommended)
   - `bluetooth_speaker.jpg` (200x140px recommended)
   - `laptop_backpack.jpg` (200x140px recommended)

3. **Open in browser**
   ```bash
   # Simply open the index.html file in your browser
   # Or use a local server (recommended)
   python -m http.server 8000
   # Then visit http://localhost:8000
   ```

## 📁 Project Structure

```
shopproto/
├── index.html          # Main HTML file with page structure
├── styles.css          # All CSS styling and responsive design
├── app.js              # All JavaScript functionality
├── image/              # Product images folder
│   ├── wireless_headphone.jpg
│   ├── smart_watch.jpg
│   ├── bluetooth_speaker.jpg
│   └── laptop_backpack.jpg
└── README.md           # Documentation (this file)
```

## 🎨 Design Features

- **Modern UI** - Clean, professional design with gradient backgrounds
- **Responsive Layout** - Works perfectly on desktop, tablet, and mobile
- **Smooth Animations** - Fade-in transitions and hover effects
- **Intuitive Navigation** - Easy section switching with smooth scrolling
- **Accessible Forms** - Well-labeled inputs with validation feedback
- **Color Scheme** - Purple gradient (#667eea to #764ba2) with complementary colors

## 💻 Technology Stack

- **HTML5** - Semantic markup and structure
- **CSS3** - Modern styling with flexbox and grid
- **Vanilla JavaScript** - No frameworks or dependencies
- **Local Storage** - Client-side state management

## 🔧 Usage Guide

### Navigation
- Click on menu items (Home, Products, Orders, Wishlist, Reviews, Support) to navigate
- Use smooth scroll for pleasant navigation experience

### Product Features
- Click **"🛒 Cart"** to add products to your cart
- Click **"❤️ Wish"** to add products to wishlist
- Manage your wishlist from the Wishlist section

### User Registration
1. Click **"Register"** button
2. Fill in your details (name, email, phone, password)
3. Submit to create account
4. You'll be automatically logged in

### User Login
1. Click **"Login"** button
2. Enter email and password from registration
3. Click "Login" to access your account
4. Your name appears in header when logged in

### Submitting Reviews
1. Navigate to **"Reviews"** section
2. Fill in your name and select a rating
3. Write your review (minimum 5 characters)
4. Click "Submit Review"
5. Your review appears in the list

### Customer Support
1. Go to **"Support"** section
2. Fill in your details and message
3. Click "Send Message"
4. Your message appears in the support messages list

## 📱 Browser Compatibility

- ✅ Chrome 90+
- ✅ Firefox 88+
- ✅ Safari 14+
- ✅ Edge 90+
- ✅ Mobile browsers

## 🔐 Security Notes

This is a prototype using client-side storage only. For production:
- Implement server-side authentication
- Use encrypted password storage
- Add CSRF protection
- Validate all inputs on backend
- Use HTTPS for data transmission

## 📊 Sample Data

### Products
```javascript
[
  { id: 1, name: "Wireless Headphones", price: 2299 },
  { id: 2, name: "Smart Watch", price: 3499 },
  { id: 3, name: "Bluetooth Speaker", price: 1299 },
  { id: 4, name: "Laptop Backpack", price: 999 }
]
```

### Initial Wishlist
- Smart Watch (₹3499)

### Sample Orders
- ORD1001: Wireless Headphones - Delivered
- ORD1002: Smart Watch - In Transit

## 🎓 Learning Outcomes

By studying this project, you'll learn:
- ✅ DOM manipulation with vanilla JavaScript
- ✅ Event handling and delegation
- ✅ State management patterns
- ✅ Form validation techniques
- ✅ Responsive CSS design
- ✅ Modal implementation
- ✅ Dynamic content rendering
- ✅ Local data persistence

## 🚀 Future Enhancements

- [ ] Add shopping cart with quantity management
- [ ] Implement payment gateway integration
- [ ] Add product search and filtering
- [ ] Implement user profile management
- [ ] Add order tracking system
- [ ] Email notification system
- [ ] Admin dashboard
- [ ] Database integration (Firebase/MongoDB)
- [ ] REST API backend
- [ ] User ratings and recommendations

## 📝 Console Debugging

The app includes console logging for debugging:
- `✅ App script loaded` - Script initialization
- `🔄 Rendering [section]` - Component rendering
- `✅ [Section] rendered` - Successful render
- `🚀 Initializing app` - App startup
- `✅ App ready!` - Ready for use

Open browser DevTools (F12) → Console tab to see logs.

## 📄 License

This project is open source and available under the MIT License. Feel free to use it for learning, personal projects, or as a starting point for your own applications.

## 👨‍💻 Author

Created as a College Assignment for Web Development & E-Commerce Portal Prototype

## 🤝 Contributing

Contributions are welcome! Feel free to:
- Report bugs
- Suggest new features
- Improve documentation
- Submit pull requests

## 📧 Support

For questions or issues, please open an issue on GitHub or contact the project maintainer.

## 🙏 Acknowledgments

- Modern CSS practices
- Responsive design principles
- UX/UI best practices
- Vanilla JavaScript patterns

---

**Made with ❤️ for learning web development**

⭐ If you found this helpful, please star the repository!
