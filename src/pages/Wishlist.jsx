import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useWishlist } from '../context/WishlistContext';
import { useCart } from '../context/CartContext';
import { Heart, ShoppingBag, Trash2, ArrowRight } from 'lucide-react';

const Wishlist = () => {
  const navigate = useNavigate();
  const { wishlistItems, removeFromWishlist, moveToCart } = useWishlist();
  const { addToCart } = useCart();

  const handleAddToCart = (product) => {
    addToCart(product);
    removeFromWishlist(product.id);
  };

  const handleRemoveFromWishlist = (productId) => {
    removeFromWishlist(productId);
  };

  const getTotalWishlistValue = () => {
    return wishlistItems.reduce((total, item) => total + item.price, 0);
  };

  return (
    <div className="wishlist-page container py-section animate-fade-in">
      <h1 className="section-title">My Wishlist</h1>
      
      {wishlistItems.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '4rem 0' }}>
          <Heart size={64} color="var(--text-dark)" style={{ margin: '0 auto 2rem' }} />
          <h2 style={{ marginBottom: '1rem' }}>Your wishlist is empty</h2>
          <p style={{ color: 'var(--text-dark)', marginBottom: '2rem' }}>
            Start adding items you love to your wishlist!
          </p>
          <button className="btn btn-primary" onClick={() => navigate('/shop')}>
            Continue Shopping
          </button>
        </div>
      ) : (
        <>
          <div className="wishlist-items">
            {wishlistItems.map((item) => (
              <div key={item.id} className="wishlist-item">
                <img 
                  src={item.image} 
                  alt={item.name} 
                  className="wishlist-item-image"
                />
                
                <div className="wishlist-item-details">
                  <h3>{item.name}</h3>
                  <p style={{ color: 'var(--text-dark)', marginBottom: '0.5rem' }}>
                    {item.category}
                  </p>
                  <p className="wishlist-item-price">₹{item.price.toFixed(2)}</p>
                </div>

                <div className="wishlist-item-actions">
                  <button 
                    className="btn btn-primary"
                    onClick={() => handleAddToCart(item)}
                    style={{ marginRight: '0.5rem' }}
                  >
                    <ShoppingBag size={16} style={{ marginRight: '0.5rem' }} />
                    Add to Cart
                  </button>
                  
                  <button 
                    className="btn btn-outline"
                    onClick={() => handleRemoveFromWishlist(item.id)}
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="wishlist-summary">
            <h3>Wishlist Summary</h3>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
              <span>Total Items:</span>
              <span>{wishlistItems.length}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
              <span>Total Value:</span>
              <span className="wishlist-item-price">₹{getTotalWishlistValue().toFixed(2)}</span>
            </div>
            
            <div style={{ marginTop: '2rem' }}>
              <button 
                className="btn btn-primary" 
                style={{ width: '100%', marginBottom: '1rem' }}
                onClick={() => navigate('/shop')}
              >
                Continue Shopping <ArrowRight size={18} style={{ marginLeft: '0.5rem' }} />
              </button>
              <button 
                className="btn btn-outline" 
                style={{ width: '100%' }}
                onClick={() => navigate('/cart')}
              >
                View Cart
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default Wishlist;
