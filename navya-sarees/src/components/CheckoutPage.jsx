import { useState, useEffect } from 'react'
import './CheckoutPage.css'

export default function CheckoutPage({ isOpen, onClose, cartItems, onConfirmOrder }) {
  const [activeStep, setActiveStep] = useState(1);
  const [paymentMethod, setPaymentMethod] = useState('card');
  
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  if (!isOpen) return null;

  const total = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const shipping = total > 50000 ? 0 : 500;
  const finalTotal = total + shipping;

  const handleNext = (e) => {
    e.preventDefault();
    if (activeStep < 3) {
      setActiveStep(activeStep + 1);
    } else {
      onConfirmOrder();
    }
  }

  return (
    <div className="checkout-overlay">
      <div className="checkout-modal">
        <button className="checkout-close" onClick={onClose}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
        </button>
        
        <div className="checkout-content">
          <div className="checkout-left">
            <h2 className="checkout-title">Secure Checkout</h2>
            
            <div className="checkout-stepper">
              <div className={`step ${activeStep >= 1 ? 'active' : ''}`}>1. Shipping</div>
              <div className={`step ${activeStep >= 2 ? 'active' : ''}`}>2. Payment</div>
              <div className={`step ${activeStep >= 3 ? 'active' : ''}`}>3. Review</div>
            </div>

            <form onSubmit={handleNext}>
              {activeStep === 1 && (
                <div className="step-content">
                  <h3 className="step-title">Shipping Details</h3>
                  <div className="form-grid">
                    <div className="form-group">
                      <label>First Name</label>
                      <input type="text" required placeholder="Priya" />
                    </div>
                    <div className="form-group">
                      <label>Last Name</label>
                      <input type="text" required placeholder="Sharma" />
                    </div>
                    <div className="form-group full-width">
                      <label>Email Address</label>
                      <input type="email" required placeholder="priya@example.com" />
                    </div>
                    <div className="form-group full-width">
                      <label>Address</label>
                      <input type="text" required placeholder="123 Silk Board Road" />
                    </div>
                    <div className="form-group">
                      <label>City</label>
                      <input type="text" required placeholder="Bangalore" />
                    </div>
                    <div className="form-group">
                      <label>Pincode</label>
                      <input type="text" required placeholder="560102" />
                    </div>
                  </div>
                </div>
              )}

              {activeStep === 2 && (
                <div className="step-content">
                  <h3 className="step-title">Payment Method</h3>
                  <div className="payment-options">
                    <label className={`payment-option ${paymentMethod === 'card' ? 'selected' : ''}`}>
                      <input type="radio" name="payment" value="card" checked={paymentMethod === 'card'} onChange={(e) => setPaymentMethod(e.target.value)} />
                      <div className="payment-option-content">
                        <span className="payment-name">Credit / Debit Card</span>
                        <div className="card-icons">
                           <span>VISA</span>
                           <span>MC</span>
                        </div>
                      </div>
                    </label>
                    <label className={`payment-option ${paymentMethod === 'upi' ? 'selected' : ''}`}>
                      <input type="radio" name="payment" value="upi" checked={paymentMethod === 'upi'} onChange={(e) => setPaymentMethod(e.target.value)} />
                      <div className="payment-option-content">
                        <span className="payment-name">UPI</span>
                        <span className="payment-desc">Google Pay, PhonePe, Paytm</span>
                      </div>
                    </label>
                    <label className={`payment-option ${paymentMethod === 'cod' ? 'selected' : ''}`}>
                      <input type="radio" name="payment" value="cod" checked={paymentMethod === 'cod'} onChange={(e) => setPaymentMethod(e.target.value)} />
                      <div className="payment-option-content">
                        <span className="payment-name">Cash on Delivery</span>
                      </div>
                    </label>
                  </div>

                  {paymentMethod === 'card' && (
                    <div className="form-grid mt-4">
                      <div className="form-group full-width">
                        <label>Card Number</label>
                        <input type="text" required placeholder="0000 0000 0000 0000" />
                      </div>
                      <div className="form-group">
                        <label>Expiry</label>
                        <input type="text" required placeholder="MM/YY" />
                      </div>
                      <div className="form-group">
                        <label>CVV</label>
                        <input type="text" required placeholder="123" />
                      </div>
                    </div>
                  )}
                  {paymentMethod === 'upi' && (
                    <div className="form-grid mt-4">
                      <div className="form-group full-width">
                        <label>UPI ID</label>
                        <input type="text" required placeholder="username@upi" />
                      </div>
                    </div>
                  )}
                </div>
              )}

              {activeStep === 3 && (
                <div className="step-content">
                  <h3 className="step-title">Review Order</h3>
                  <div className="review-items">
                    {cartItems.map((item) => (
                      <div key={item.id} className="review-item">
                        <img src={item.image} alt={item.name} />
                        <div className="review-item-details">
                          <h4>{item.name}</h4>
                          <p>Qty: {item.quantity}</p>
                        </div>
                        <div className="review-item-price">
                          ₹{(item.price * item.quantity).toLocaleString()}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div className="checkout-actions">
                {activeStep > 1 && (
                  <button type="button" className="btn-secondary" onClick={() => setActiveStep(activeStep - 1)}>
                    Back
                  </button>
                )}
                <button type="submit" className="btn-primary">
                  {activeStep === 3 ? 'Place Order' : 'Continue'}
                </button>
              </div>
            </form>
          </div>
          
          <div className="checkout-right">
            <h3 className="summary-title">Order Summary</h3>
            <div className="summary-list">
              <div className="summary-row">
                <span>Subtotal</span>
                <span>₹{total.toLocaleString()}</span>
              </div>
              <div className="summary-row">
                <span>Shipping</span>
                <span>{shipping === 0 ? 'Free' : `₹${shipping}`}</span>
              </div>
              <div className="summary-divider"></div>
              <div className="summary-row total">
                <span>Total</span>
                <span>₹{finalTotal.toLocaleString()}</span>
              </div>
            </div>
            <div className="secure-badge">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect><path d="M7 11V7a5 5 0 0 1 10 0v4"></path></svg>
              <span>Secure SSL Checkout</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
