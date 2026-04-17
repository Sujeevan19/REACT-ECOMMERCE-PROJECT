import React from 'react';
import { useCart } from './contexts/CartContext';
import { useTheme } from './contexts/ThemeContext';

const SearchBar = ({ searchTerm, onSearchChange, selectedCategory, onCategoryChange, categories }) => {
  const { getCartCount } = useCart();
  const { isDarkMode } = useTheme();

  return (
    <div className="bg-light py-4 mb-5 position-relative">
      <div className="container">
        <div className="d-flex justify-content-between align-items-center mb-4">
          <h1 className="mb-0 text-dark">Our Products</h1>
          <div className="d-flex align-items-center gap-3">
            <span className="badge bg-primary fs-6">
              {getCartCount()} items in cart
            </span>
          </div>
        </div>
        <div className="row g-3">
          <div className="col-md-6">
            <div className="input-group">
              <span className="input-group-text">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="11" cy="11" r="8"/>
                  <path d="m21 21-4.35-4.35"/>
                </svg>
              </span>
              <input
                type="text"
                className="form-control form-control-lg border-start-0"
                placeholder="Search by product name..."
                value={searchTerm}
                onChange={(e) => onSearchChange(e.target.value)}
              />
            </div>
          </div>
          <div className="col-md-6">
            <div className="input-group">
              <span className="input-group-text">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 17H2a3 3 0 0 0 3-3V9a7 7 0 0 1 14 0v5a3 3 0 0 0 3 3zm-8.27 4a2 2 0 0 1-3.46 0"/>
                </svg>
              </span>
              <select
                className="form-select form-select-lg border-start-0"
                value={selectedCategory}
                onChange={(e) => onCategoryChange(e.target.value)}
              >
                <option value="">All Categories</option>
                {categories.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SearchBar;
