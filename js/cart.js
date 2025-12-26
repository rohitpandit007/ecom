/**
 * Cart Module
 * Logic for managing shopping cart state and persistence.
 * Uses localStorage to ensure data survives page refreshes.
 */

const STORAGE_KEY = 'swiftshop_cart';

/**
 * Retrieves the current cart from localStorage.
 * Handles potential JSON parsing errors.
 */
export function getCart() {
    try {
        const savedCart = localStorage.getItem(STORAGE_KEY);
        return savedCart ? JSON.parse(savedCart) : [];
    } catch (error) {
        console.error("Failed to parse cart from storage:", error);
        return [];
    }
}

/**
 * Saves the cart state to localStorage.
 */
function saveCart(cart) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
}

/**
 * Adds a product to the cart or increments quantity if it exists.
 * @param {Object} product - The product object from the API.
 */
export function addToCart(product) {
    const cart = getCart();
    const existingItem = cart.find(item => item.id === product.id);

    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            id: product.id,
            title: product.title,
            price: product.price,
            thumbnail: product.thumbnail,
            quantity: 1
        });
    }

    saveCart(cart);
    return cart;
}

/**
 * Removes an item entirely from the cart by ID.
 */
export function removeFromCart(productId) {
    const cart = getCart();
    const updatedCart = cart.filter(item => item.id !== productId);
    saveCart(updatedCart);
    return updatedCart;
}

/**
 * Updates the quantity of a specific item.
 * Removes item if quantity drops to zero.
 */
export function updateQuantity(productId, delta) {
    let cart = getCart();
    const item = cart.find(item => item.id === productId);

    if (item) {
        item.quantity += delta;
        if (item.quantity <= 0) {
            return removeFromCart(productId);
        }
    }

    saveCart(cart);
    return cart;
}

/**
 * Returns the total number of items in the cart.
 */
export function getCartCount() {
    const cart = getCart();
    return cart.reduce((total, item) => total + item.quantity, 0);
}

/**
 * Calculates the total price of all items in the cart.
 */
export function getCartTotal() {
    const cart = getCart();
    return cart.reduce((total, item) => total + (item.price * item.quantity), 0);
}

/**
 * Clears the cart (used after successful mock checkout).
 */
export function clearCart() {
    localStorage.removeItem(STORAGE_KEY);
}