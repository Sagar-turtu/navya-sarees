import { useEffect } from 'react'
import './OrderConfirmation.css'

export default function OrderConfirmation({ isOpen, onClose }) {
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

  return (
    <div className="confirmation-overlay">
      <div className="confirmation-modal text-center">
        <div className="success-animation">
          <svg className="checkmark" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 52 52">
            <circle className="checkmark-circle" cx="26" cy="26" r="25" fill="none"/>
            <path className="checkmark-check" fill="none" d="M14.1 27.2l7.1 7.2 16.7-16.8"/>
          </svg>
        </div>
        
        <h2 className="confirmation-title">Order Confirmed!</h2>
        <p className="confirmation-desc">
          Thank you for choosing Navya Sarees. Your order has been successfully placed and is being processed.
        </p>
        
        <div className="order-details-box">
          <div className="detail-row">
            <span>Order ID:</span>
            <strong>#NAVYA-{Math.floor(100000 + Math.random() * 900000)}</strong>
          </div>
          <div className="detail-row">
            <span>Expected Delivery:</span>
            <strong>3-5 Business Days</strong>
          </div>
        </div>

        <button className="btn-primary" onClick={onClose}>
          Continue Shopping
        </button>
      </div>
    </div>
  )
}
