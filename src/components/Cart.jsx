import React from 'react';
import { useCart } from '../contexts/CartContext';

const Cart = ({ isOpen, onClose }) => {
  const { cartItems, removeFromCart, updateQuantity, getCartTotal, getCartCount } = useCart();

  if (!isOpen) return null;

  return (
    <div className="cart-overlay">
      <div className="cart-sidebar">
        <div className="cart-header">
          <h4>Shopping Cart ({getCartCount()})</h4>
          <button className="btn-close" onClick={onClose}></button>
        </div>
        
        <div className="cart-body">
          {cartItems.length === 0 ? (
            <p className="text-muted text-center">Your cart is empty</p>
          ) : (
            <>
              {cartItems.map(item => (
                <div key={item.id} className="cart-item">
                  <div className="cart-item-image">
                    <img src={item.image} alt={item.name} />
                  </div>
                  <div className="cart-item-details">
                    <h6 className="cart-item-name">{item.name}</h6>
                    <p className="cart-item-price">${item.price}</p>
                    <div className="cart-item-quantity">
                      <button 
                        className="btn btn-sm btn-outline-secondary"
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                      >
                        -
                      </button>
                      <span className="mx-2">{item.quantity}</span>
                      <button 
                        className="btn btn-sm btn-outline-secondary"
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      >
                        +
                      </button>
                    </div>
                  </div>
                  <button 
                    className="btn btn-sm btn-danger"
                    onClick={() => removeFromCart(item.id)}
                  >
                    Remove
                  </button>
                </div>
              ))}
            </>
          )}
        </div>
        
        {cartItems.length > 0 && (
          <div className="cart-footer">
            <div className="cart-total">
              <h5>Total: ${getCartTotal().toFixed(2)}</h5>
            </div>
            <button className="btn btn-success w-100">Checkout</button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Cart;
