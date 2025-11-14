console.log("✅ App script loaded")

// DATA
const products = [
    { id: 1, name: "Wireless Headphones", price: 2299, image: "./image/wireless_headphone.jpg" },
    { id: 2, name: "Smart Watch", price: 3499, image: "./image/smart_watch.jpg" },
    { id: 3, name: "Bluetooth Speaker", price: 1299, image: "./image/bluetooth_speaker.jpg" },
    { id: 4, name: "Laptop Backpack", price: 999, image: "./image/laptop_backpack.jpg" }
]

const appState = {
    currentUser: null,
    users: [],
    wishlist: [{ id: 2, name: "Smart Watch", price: 3499 }],
    orders: [
        { id: "ORD1001", items: ["Wireless Headphones"], status: "Delivered" },
        { id: "ORD1002", items: ["Smart Watch"], status: "In Transit" }
    ],
    reviews: [
        { name: "Anita", rating: 5, text: "Excellent product!", date: "2025-11-01" }
    ],
    supportMessages: []
}

// RENDER PRODUCTS
function renderProducts() {
    console.log("🔄 Rendering products")
    const grid = document.getElementById("productsGrid")
    grid.innerHTML = products.map(p => `
        <div class="product-card">
            <img src="${p.image}" class="product-image" alt="${p.name}" 
                 onerror="this.src='https://via.placeholder.com/250x180?text=${encodeURIComponent(p.name)}'">
            <div class="product-title">${p.name}</div>
            <div class="product-price">₹ ${p.price}</div>
            <div class="product-actions">
                <button class="btn-primary" onclick="addToCart(${p.id})">🛒 Cart</button>
                <button class="btn-secondary" onclick="addToWishlist(${p.id})">❤️ Wish</button>
            </div>
        </div>
    `).join("")
    console.log("✅ Products rendered")
}

function addToCart(productId) {
    const product = products.find(p => p.id === productId)
    alert(`✅ ${product.name} added to cart!`)
}

function addToWishlist(productId) {
    const product = products.find(p => p.id === productId)
    if (!appState.wishlist.find(w => w.id === productId)) {
        appState.wishlist.push(product)
        alert(`❤️ ${product.name} added to wishlist!`)
        renderWishlist()
    } else {
        alert("Already in wishlist!")
    }
}

// RENDER WISHLIST
function renderWishlist() {
    console.log("🔄 Rendering wishlist")
    const container = document.getElementById("wishlistContainer")
    if (appState.wishlist.length === 0) {
        container.innerHTML = '<div class="empty-state">Your wishlist is empty</div>'
        return
    }
    container.innerHTML = appState.wishlist.map((item, idx) => `
        <div class="card">
            <div class="card-header">
                <span>${item.name}</span>
                <button class="btn-danger" onclick="removeFromWishlist(${idx})">Remove</button>
            </div>
            <div class="card-content">₹ ${item.price}</div>
        </div>
    `).join("")
}

function removeFromWishlist(index) {
    appState.wishlist.splice(index, 1)
    renderWishlist()
}

// RENDER ORDERS
function renderOrders() {
    console.log("🔄 Rendering orders")
    const container = document.getElementById("ordersContainer")
    container.innerHTML = appState.orders.map(order => `
        <div class="card">
            <div class="card-header">
                <span>${order.id}</span>
                <span style="background: #667eea; color: white; padding: 4px 12px; border-radius: 4px; font-size: 12px;">${order.status}</span>
            </div>
            <div class="card-content">${order.items.join(", ")}</div>
        </div>
    `).join("")
}

// RENDER REVIEWS
function renderReviews() {
    console.log("🔄 Rendering reviews")
    const container = document.getElementById("reviewsContainer")
    if (appState.reviews.length === 0) {
        container.innerHTML = '<div class="empty-state">No reviews yet. Be the first!</div>'
        return
    }
    container.innerHTML = appState.reviews.map(review => `
        <div class="card">
            <div class="card-header">
                <span><strong>${review.name}</strong> ${review.rating > 0 ? "⭐".repeat(review.rating) : ""}</span>
                <span style="color: #999; font-size: 12px;">${review.date}</span>
            </div>
            <div class="card-content">${review.text}</div>
        </div>
    `).join("")
}

function submitReview(e) {
    e.preventDefault()
    const name = document.getElementById("reviewName").value
    const rating = Number(document.getElementById("reviewRating").value)
    const text = document.getElementById("reviewText").value

    if (!name || !rating || !text) {
        alert("Please fill all fields")
        return
    }

    appState.reviews.unshift({
        name,
        rating,
        text,
        date: new Date().toISOString().split('T')[0]
    })

    document.getElementById("reviewForm").reset()
    renderReviews()
    alert("✅ Review submitted!")
}

// SUPPORT
function submitSupport(e) {
    e.preventDefault()
    const name = document.getElementById("supportName").value
    const email = document.getElementById("supportEmail").value
    const message = document.getElementById("supportMessage").value

    appState.supportMessages.push({ name, email, message, date: new Date().toLocaleString() })
    document.getElementById("supportForm").reset()
    renderSupportMessages()
    alert("✅ Message sent!")
}

function renderSupportMessages() {
    const container = document.getElementById("supportMessages")
    if (appState.supportMessages.length === 0) {
        container.innerHTML = '<div class="empty-state">No messages yet</div>'
        return
    }
    container.innerHTML = `<h3 style="margin-bottom: 15px;">Messages (${appState.supportMessages.length})</h3>` + 
        appState.supportMessages.map(msg => `
            <div class="card">
                <div class="card-header">
                    <span><strong>${msg.name}</strong></span>
                    <span style="color: #999; font-size: 12px;">${msg.date}</span>
                </div>
                <div class="card-content">${msg.email}<br>${msg.message}</div>
            </div>
        `).join("")
}

// AUTH
function handleLogin(e) {
    e.preventDefault()
    const email = document.getElementById("loginEmail").value
    const password = document.getElementById("loginPassword").value

    const user = appState.users.find(u => u.email === email && u.password === password)
    if (!user) {
        alert("Invalid credentials")
        return
    }

    appState.currentUser = { name: user.name, email: user.email }
    updateAuthUI()
    closeModals()
    alert(`✅ Welcome back, ${user.name}!`)
}

function handleRegister(e) {
    e.preventDefault()
    const name = document.getElementById("registerName").value
    const email = document.getElementById("registerEmail").value
    const phone = document.getElementById("registerPhone").value
    const password = document.getElementById("registerPassword").value

    if (appState.users.find(u => u.email === email)) {
        alert("Email already registered")
        return
    }

    appState.users.push({ name, email, phone, password })
    appState.currentUser = { name, email }
    updateAuthUI()
    closeModals()
    alert(`✅ Welcome, ${name}!`)
}

function updateAuthUI() {
    const authSection = document.getElementById("authSection")
    if (appState.currentUser) {
        authSection.innerHTML = `
            <div class="user-info">
                <span class="user-name">${appState.currentUser.name}</span>
                <button class="btn-danger" onclick="handleLogout()" style="padding: 5px 12px; font-size: 12px;">Logout</button>
            </div>
        `
    } else {
        authSection.innerHTML = `
            <button class="btn-primary" onclick="openLoginModal()">Login</button>
            <button class="btn-secondary" onclick="openRegisterModal()">Register</button>
        `
    }
}

function handleLogout() {
    appState.currentUser = null
    updateAuthUI()
    alert("✅ Logged out!")
}

// NAVIGATION
function showSection(sectionId) {
    document.querySelectorAll(".section").forEach(s => s.classList.remove("active"))
    document.getElementById(sectionId).classList.add("active")
    window.scrollTo(0, 0)
}

// MODALS
function openLoginModal() {
    document.getElementById("loginModal").classList.add("active")
}

function openRegisterModal() {
    document.getElementById("registerModal").classList.add("active")
}

function closeModals() {
    document.getElementById("loginModal").classList.remove("active")
    document.getElementById("registerModal").classList.remove("active")
}

// INIT
function init() {
    console.log("🚀 Initializing app")
    renderProducts()
    renderOrders()
    renderWishlist()
    renderReviews()
    renderSupportMessages()
    updateAuthUI()
    console.log("✅ App ready!")
}

document.addEventListener("DOMContentLoaded", init)

