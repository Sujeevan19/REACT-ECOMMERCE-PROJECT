# React E-Commerce Store

A modern e-commerce product grid page built with React, Vite, and Bootstrap.

## Features

- **Product Grid Layout**: Responsive grid display of products using Bootstrap
- **Search Functionality**: Filter products by name in real-time
- **Category Filter**: Filter products by category
- **Responsive Design**: Mobile-friendly responsive layout
- **Product Cards**: Individual product cards with images, descriptions, and prices
- **React Props**: Component-based architecture using React props
- **Bootstrap Styling**: Professional styling with Bootstrap 5

## Project Structure

```
src/
├── main.jsx              # Application entry point
├── App.jsx              # Main application component
├── App.css              # Application styles
├── SearchBar.jsx        # Search and filter component
├── ProductCard.jsx      # Individual product card component
└── index.css            # Global styles
```

## Components

### SearchBar Component
- Search input to filter products by name
- Category dropdown selector
- Real-time filtering
- Props: `searchTerm`, `onSearchChange`, `selectedCategory`, `onCategoryChange`, `categories`

### ProductCard Component
- Displays individual product information
- Shows product image, name, category, description, and price
- Add to cart button
- Props: `product`

### App Component
- Main application component
- Manages search state and category selection
- Filters products based on user input
- Uses `useMemo` for optimized filtering
- Uses `useState` for managing filter states

## Getting Started

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Start Development Server**
   ```bash
   npm run dev
   ```
   The application will open at `http://localhost:3000`

3. **Build for Production**
   ```bash
   npm run build
   ```

4. **Preview Production Build**
   ```bash
   npm run preview
   ```

## Available Products

The application includes 12 sample products across 5 categories:
- **Electronics**: Wireless Headphones, Smart Watch, Bluetooth Speaker
- **Sports**: Running Shoes, Yoga Mat, Protein Powder
- **Home**: Coffee Maker, Desk Lamp
- **Books**: Novel Book Set, Programming Guide
- **Fashion**: Backpack, Summer Sunglasses

## Technologies Used

- **React 18**: UI library
- **Vite**: Fast build tool and development server
- **Bootstrap 5**: CSS framework for styling
- **CSS 3**: Custom styling for animations and effects

## Styling Features

- Product cards with hover effects and smooth transitions
- Grid layout that adapts to different screen sizes
- Mobile-responsive design
- Professional color scheme with Bootstrap utilities

## Future Enhancements

- Add shopping cart functionality
- Implement product detail pages
- Add sorting options (price, popularity)
- Integrate with a backend API
- Add user authentication
- Implement payment processing
