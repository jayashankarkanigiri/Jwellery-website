import React from 'react';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { useNavigate } from 'react-router-dom';
import { Trash2, Plus, Minus, ArrowRight, Heart } from 'lucide-react';

const Cart = () => {
  const { cartItems, removeFromCart, updateQuantity, getCartTotal } = useCart();
  const { addToWishlist } = useWishlist();
  const navigate = useNavigate();

  return (
    <div className="cart-page container py-section animate-fade-in">
      <h1 className="section-title">Your Cart</h1>
      
      {cartItems.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '4rem 0' }}>
          <ShoppingBagBigIcon />
          <h2 style={{ marginBottom: '1rem' }}>Your cart is empty</h2>
          <p style={{ color: 'var(--text-dark)', marginBottom: '2rem' }}>Looks like you haven't added anything to your cart yet.</p>
          <button className="btn btn-primary" onClick={() => navigate('/shop')}>
            Continue Shopping
          </button>
        </div>
      ) : (
        <div className="grid" style={{ gridTemplateColumns: '2fr 1fr', gap: '3rem' }}>
          <div className="cart-items">
            {cartItems.map((item) => (
              <div key={item.id} style={{ display: 'flex', gap: '1.5rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '1.5rem', marginBottom: '1.5rem' }}>
                <img src={item.image} alt={item.name} style={{ width: '120px', height: '120px', objectFit: 'cover', borderRadius: '8px' }} />
                
                <div style={{ flex: 1 }}>
                  <h3 style={{ fontSize: '1.2rem', marginBottom: '0.5rem' }}>{item.name}</h3>
                  <p style={{ color: 'var(--text-dark)', marginBottom: '1rem' }}>{item.category}</p>
                  <p className="product-price">₹{item.price.toFixed(2)}</p>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', justifyContent: 'space-between' }}>
                  <div style={{ display: 'flex', gap: '0.5rem' }}>
                    <button 
                      onClick={() => {
                        addToWishlist(item);
                        removeFromCart(item.id);
                      }} 
                      style={{ color: 'var(--primary-navy)' }}
                      title="Move to Wishlist"
                    >
                      <Heart size={20} />
                    </button>
                    <button onClick={() => removeFromCart(item.id)} style={{ color: 'var(--danger)' }}>
                      <Trash2 size={20} />
                    </button>
                  </div>
                  
                  <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', backgroundColor: 'var(--bg-light)', padding: '0.5rem', borderRadius: '4px' }}>
                    <button onClick={() => updateQuantity(item.id, item.quantity - 1)} disabled={item.quantity <= 1}><Minus size={16}/></button>
                    <span style={{ fontWeight: 'bold' }}>{item.quantity}</span>
                    <button onClick={() => updateQuantity(item.id, item.quantity + 1)}><Plus size={16}/></button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="cart-summary" style={{ backgroundColor: 'var(--bg-white)', padding: '2rem', borderRadius: '8px', border: '1px solid var(--border-color)', height: 'fit-content' }}>
            <h3 style={{ fontSize: '1.5rem', marginBottom: '1.5rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '1rem' }}>Order Summary</h3>
            
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
              <span>Subtotal</span>
              <span>₹{getCartTotal().toFixed(2)}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
              <span>Shipping</span>
              <span>Free</span>
            </div>
            
            <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '2rem', borderTop: '1px solid var(--border-color)', paddingTop: '1rem', fontWeight: 'bold', fontSize: '1.2rem' }}>
              <span>Total</span>
              <span className="product-price">₹{getCartTotal().toFixed(2)}</span>
            </div>

            <div style={{ margin: '1.5rem 0', padding: '1rem', backgroundColor: 'var(--bg-light)', borderRadius: '4px', borderLeft: '4px solid var(--accent-turquoise)' }}>
              <p style={{ fontSize: '0.9rem', color: 'var(--primary-navy)', fontWeight: '500' }}>
                🚚 Delivered within 5 to 7 working days
              </p>
            </div>

            <button 
              className="btn btn-primary" 
              style={{ width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', marginBottom: '1rem' }}
              onClick={() => navigate('/checkout')}
            >
              Proceed to Checkout <ArrowRight size={18} />
            </button>
            <button 
              className="btn btn-outline" 
              style={{ width: '100%' }}
              onClick={() => navigate('/shop')}
            >
              Continue Shopping
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

const ShoppingBagBigIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="var(--text-dark)" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" style={{ margin: '0 auto 1.5rem' }}>
      <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"></path>
      <line x1="3" y1="6" x2="21" y2="6"></line>
      <path d="M16 10a4 4 0 0 1-8 0"></path>
    </svg>
)

export default Cart;
