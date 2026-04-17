import React, { useState, useMemo } from 'react';
import { ThemeProvider, useTheme } from './contexts/ThemeContext';
import { CartProvider } from './contexts/CartContext';
import SearchBar from './SearchBar';
import ProductCard from './ProductCard';
import Cart from './components/Cart';
import ThemeToggle from './components/ThemeToggle';
import './App.css';

// Sample product data
const PRODUCTS = [
  {
    id: 1,
    name: 'Wireless Headphones',
    category: 'Electronics',
    price: 79.99,
    description: 'High-quality wireless headphones with noise cancellation',
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=400&fit=crop'
  },
  {
    id: 2,
    name: 'Smart Watch',
    category: 'Electronics',
    price: 199.99,
    description: 'Feature-rich smartwatch with health tracking',
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=400&fit=crop'
  },
  {
    id: 3,
    name: 'Running Shoes',
    category: 'Sports',
    price: 89.99,
    description: 'Comfortable and durable running shoes',
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=400&fit=crop'
  },
  {
    id: 4,
    name: 'Yoga Mat',
    category: 'Sports',
    price: 34.99,
    description: 'Non-slip yoga mat for your fitness routine',
    image: 'https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=400&h=400&fit=crop'
  },
  {
    id: 5,
    name: 'Coffee Maker',
    category: 'Home',
    price: 129.99,
    description: 'Programmable coffee maker with timer',
    image: 'https://images.unsplash.com/photo-1517668808822-9ebb02ae2a0e?w=400&h=400&fit=crop'
  },
  {
    id: 6,
    name: 'Desk Lamp',
    category: 'Home',
    price: 44.99,
    description: 'LED desk lamp with adjustable brightness',
    image: 'https://images.unsplash.com/photo-1565182999555-fde80c60d718?w=400&h=400&fit=crop'
  },
  {
    id: 7,
    name: 'Novel Book Set',
    category: 'Books',
    price: 59.99,
    description: 'Collection of best-selling novels',
    image: 'https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?w=400&h=400&fit=crop'
  },
  {
    id: 8,
    name: 'Programming Guide',
    category: 'Books',
    price: 49.99,
    description: 'Complete guide to modern programming',
    image: 'https://images.unsplash.com/photo-1507842072343-583f20270319?w=400&h=400&fit=crop'
  },
  {
    id: 9,
    name: 'Backpack',
    category: 'Fashion',
    price: 69.99,
    description: 'Durable and stylish travel backpack',
    image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&h=400&fit=crop'
  },
  {
    id: 10,
    name: 'Summer Sunglasses',
    category: 'Fashion',
    price: 99.99,
    description: 'UV protective stylish sunglasses',
    image: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=400&h=400&fit=crop'
  },
  {
    id: 11,
    name: 'Protein Powder',
    category: 'Sports',
    price: 39.99,
    description: 'High-quality protein powder for fitness',
    image: 'https://images.unsplash.com/photo-1593062096033-9a26b09da705?w=400&h=400&fit=crop'
  },
  {
    id: 12,
    name: 'Bluetooth Speaker',
    category: 'Electronics',
    price: 59.99,
    description: 'Portable Bluetooth speaker with great sound',
    image: 'https://images.unsplash.com/photo-1589003077984-894e133814c9?w=400&h=400&fit=crop'
  }
];

function AppContent() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [isCartOpen, setIsCartOpen] = useState(false);
  const { isDarkMode } = useTheme();

  // Get unique categories
  const categories = useMemo(() => {
    return [...new Set(PRODUCTS.map((p) => p.category))];
  }, []);

  // Filter products based on search term and category
  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter((product) => {
      const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory = selectedCategory === '' || product.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });
  }, [searchTerm, selectedCategory]);

  return (
    <div className={`min-vh-100 ${isDarkMode ? 'bg-dark' : 'bg-light'}`}>
      <SearchBar
        searchTerm={searchTerm}
        onSearchChange={setSearchTerm}
        selectedCategory={selectedCategory}
        onCategoryChange={setSelectedCategory}
        categories={categories}
      />

      <div className="container mb-5">
        {filteredProducts.length > 0 ? (
          <div className="row g-4">
            {filteredProducts.map((product) => (
              <div key={product.id} className="col-12 col-sm-6 col-lg-4 col-xl-3">
                <ProductCard product={product} />
              </div>
            ))}
          </div>
        ) : (
          <div className="no-results">
            <h4>No products found</h4>
            <p>Try adjusting your search or filter criteria</p>
          </div>
        )}

        <div className="row mt-5">
          <div className="col-12">
            <p className="text-center text-muted">
              Showing {filteredProducts.length} of {PRODUCTS.length} products
            </p>
          </div>
        </div>
      </div>

      {/* Cart Button */}
      <button 
        className="cart-button"
        onClick={() => setIsCartOpen(true)}
      >
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="9" cy="21" r="1"/>
          <circle cx="20" cy="21" r="1"/>
          <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/>
        </svg>
        Cart
      </button>

      {/* Theme Toggle */}
      <ThemeToggle />

      <Cart isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
    </div>
  );
}

function App() {
  return (
    <ThemeProvider>
      <CartProvider>
        <AppContent />
      </CartProvider>
    </ThemeProvider>
  );
}

export default App;
