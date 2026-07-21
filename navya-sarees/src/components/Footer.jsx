import './Footer.css'

export default function Footer() {
  return (
    <footer className="footer" id="contact">
      <div className="footer-top container">
        <div className="footer-brand">
          <div className="footer-logo">
            <span className="brand-accent"></span>
            <span className="brand-text">Navya</span>
            <span className="brand-subtext">SAREES</span>
          </div>
          <p className="footer-desc">
            Discover timeless elegance with our handcrafted sarees. We bring you the finest collection of traditional and contemporary designs, woven with passion in the heart of Varanasi.
          </p>
          <div className="footer-concierge">
            <h5>Varanasi Concierge</h5>
            <p>+91 98765 43210</p>
            <p>concierge@navyasarees.com</p>
          </div>
        </div>
        <div className="footer-links">
          <div className="link-group">
            <h4>Quick Links</h4>
            <a href="/">Home</a>
            <a href="/">Shop</a>
            <a href="/">New Arrivals</a>
          </div>
          <div className="link-group">
            <h4>Categories</h4>
            <a href="#">Silk Sarees</a>
            <a href="#">Cotton Sarees</a>
            <a href="#">Bridal Collection</a>
            <a href="#">Festival Wear</a>
          </div>
          <div className="link-group">
            <h4>Customer Service</h4>
            <a href="#">Contact Us</a>
            <a href="#">Shipping & Returns</a>
            <a href="#">Size Guide</a>
            <a href="#">FAQ</a>
          </div>
        </div>

        <div className="footer-newsletter">
          <h4>Stay Connected</h4>
          <p>Subscribe to receive updates on new arrivals and exclusive offers.</p>
          <div className="newsletter-form">
            <input type="email" placeholder="Enter your email" />
            <button>Subscribe</button>
          </div>
          <div className="footer-social-section">
            <span className="social-label">Follow us</span>
            <div className="social-icons">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M23.953 4.57a10 10 0 0 1-2.825.775 4.96 4.96 0 0 0 2.163-2.723c-.951.555-2.005.959-3.127 1.186a4.92 4.92 0 0 0-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 0 0-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 0 1-2.228-.616v.06a4.923 4.923 0 0 0 3.946 4.827 4.034 4.034 0 0 1-1.12.155c-.27 0-.53-.03-.79-.06a4.917 4.917 0 0 0 4.6 3.42A9.86 9.86 0 0 1 0 19.54a13.89 13.89 0 0 0 7.548 2.212c9.057 0 14.01-7.507 14.01-14.013 0-.213 0-.425-.015-.636.96-.695 1.795-1.56 2.455-2.55z"/></svg>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm4.001 6h-3.667c-2.825 0-4.334 1.669-4.334 4.255v2.411H6.667v3.334h1.667V22h3.334v-6h2.264l.402-3.334h-2.666v-1.939c0-.804.223-1.393 1.417-1.393h1.483V6z"/></svg>
            </div>
          </div>
        </div>
      </div>

      <div className="footer-trust container">
        <div className="trust-item">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M5 12h14M12 5l7 7-7 7"/>
            <rect x="2" y="2" width="20" height="20" rx="4"/>
          </svg>
          <div>
            <strong>Free Shipping</strong>
            <span>On orders above ₹500</span>
          </div>
        </div>
        <div className="trust-item">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 22s-8-4.5-8-11.8V5l8-3 8 3v5.2c0 7.3-8 11.8-8 11.8z"/>
          </svg>
          <div>
            <strong>Secure Payments</strong>
            <span>100% safe & secure</span>
          </div>
        </div>
        <div className="trust-item">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M21 12a9 9 0 1 1-9-9"/>
            <path d="M21 3v6h-6"/>
          </svg>
          <div>
            <strong>Easy Returns</strong>
            <span>7-day return policy</span>
          </div>
        </div>
        <div className="trust-item">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M22 12h-4l-3 9L9 3l-3 9H2"/>
          </svg>
          <div>
            <strong>24/7 Support</strong>
            <span>Dedicated assistance</span>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container">
          <p>&copy; 2026 Navya Sarees. All rights reserved.</p>
          <div className="footer-badges">
            <span>Authentic Silkmark</span>
            <span>Handcrafted in India</span>
          </div>
          <div className="admin-btn-wrapper">
            <a href="/admin" className="btn-admin-login">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{marginRight: '6px'}}><rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect><path d="M7 11V7a5 5 0 0 1 10 0v4"></path></svg>
              Admin Login
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
