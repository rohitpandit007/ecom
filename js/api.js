/**
 * API Module
 * Handles all communication with the DummyJSON service.
 */

const BASE_URL = 'https://dummyjson.com';

/**
 * Fetch products with optional filtering and sorting
 */
export async function fetchProducts({ limit = 20, skip = 0, select, sortBy, order } = {}) {
    try {
        let url = `${BASE_URL}/products?limit=${limit}&skip=${skip}`;
        if (sortBy) url += `&sortBy=${sortBy}&order=${order || 'asc'}`;
        if (select) url += `&select=${select}`;

        const response = await fetch(url);
        if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);

        const data = await response.json();
        return { products: data.products || [], total: data.total || 0, error: null };
    } catch (error) {
        console.error("fetchProducts failed:", error);
        return { products: [], total: 0, error: "Failed to load products." };
    }
}

/**
 * Search products
 */
export async function searchProducts(query) {
    if (!query?.trim()) return fetchProducts();

    try {
        const response = await fetch(`${BASE_URL}/products/search?q=${encodeURIComponent(query.trim())}`);
        if (!response.ok) throw new Error("Search failed");

        const data = await response.json();
        return { products: data.products || [], total: data.total || 0, error: null };
    } catch (error) {
        return { products: [], total: 0, error: "Search failed. Check your connection." };
    }
}

/**
 * Fetch all categories
 */
export async function fetchCategories() {
    try {
        const response = await fetch(`${BASE_URL}/products/categories`);
        if (!response.ok) throw new Error("Failed to fetch categories");
        return await response.json();
    } catch (error) {
        console.error(error);
        return [];
    }
}

/**
 * Fetch products by category
 */
export async function fetchProductsByCategory(category) {
    if (category === 'all') return fetchProducts();

    try {
        const response = await fetch(`${BASE_URL}/products/category/${category}`);
        if (!response.ok) throw new Error("Failed to fetch categorized products");
        const data = await response.json();
        return { products: data.products || [], total: data.total || 0, error: null };
    } catch (error) {
        return { products: [], total: 0, error: "Category load failed." };
    }
}

/**
 * Fetch a single product by ID
 */
export async function fetchProductById(id) {
    try {
        const response = await fetch(`${BASE_URL}/products/${id}`);
        if (!response.ok) throw new Error("Product not found");
        return await response.json();
    } catch (error) {
        return null;
    }
}
