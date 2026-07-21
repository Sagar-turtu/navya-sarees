import { useState, useEffect } from 'react'
import './Navbar.css'

export default function Navbar({ cartCount, wishlistCount, onCartClick, onWishlistClick, onLogoClick, onProductsClick, onSearchClick, isHomePage = true, onProfileClick, onSectionClick }) {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [navSearch, setNavSearch] = useState('')

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50)
    const handleResize = () => { if (window.innerWidth > 768) setMenuOpen(false) }
    window.addEventListener('scroll', handleScroll)
    window.addEventListener('resize', handleResize)
    return () => {
      window.removeEventListener('scroll', handleScroll)
      window.removeEventListener('resize', handleResize)
    }
  }, [])

  const handleNavSearchKey = (e) => {
    if (e.key === 'Enter' && navSearch.trim()) {
      onSearchClick()
    }
  }

  const isScrolledOrNotHome = scrolled || !isHomePage;

  return (
    <header className={`navbar ${isScrolledOrNotHome ? 'navbar-scrolled' : ''}`}>
      {/* Row 1: Logo (Left) | Search bar (Dead Center) | Wishlist, Cart, Profile (Right) */}
      <div className="navbar-top container">
        <div className="nav-col nav-col-left">
          <button className="navbar-brand" onClick={onLogoClick}>
            <div className="brand-border"></div>
            <span className="brand-text">Navya</span>
            <span className="brand-subtext">SAREES</span>
          </button>
        </div>

        <div className="nav-col nav-col-center">
          <div className="nav-search-bar" onClick={onSearchClick} role="button" tabIndex={0}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
            </svg>
            <input
              type="text"
              placeholder="Search silk sarees, organza, banarasi..."
              value={navSearch}
              onChange={e => setNavSearch(e.target.value)}
              onFocus={onSearchClick}
              onKeyDown={handleNavSearchKey}
              readOnly
            />
            <span className="search-shortcut">⌘K</span>
          </div>
        </div>

        <div className="nav-col nav-col-right">
          <div className="navbar-right">
            <button className="icon-btn search-active-btn" onClick={onSearchClick} aria-label="Search">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
              </svg>
            </button>
            <button className="icon-btn cart-icon" onClick={onWishlistClick} aria-label="Wishlist">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78L12 21.23l8.84-8.84a5.5 5.5 0 0 0 0-7.78z"/>
              </svg>
              {wishlistCount > 0 && <span className="cart-badge">{wishlistCount}</span>}
            </button>
            <button className="icon-btn cart-icon" onClick={onCartClick} aria-label="Cart">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="8" cy="21" r="1"/><circle cx="21" cy="21" r="1"/>
                <path d="M3.06 6.5h18.8l-1.7 10.7a2.5 2.5 0 0 1-2.5 2.3H7.4a2.5 2.5 0 0 1-2.5-2.3L3.06 6.5z"/>
              </svg>
              {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
            </button>
            <button className="icon-btn" onClick={onProfileClick} aria-label="Profile">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
                <circle cx="12" cy="7" r="4"/>
              </svg>
            </button>
          </div>
        </div>
      </div>

      <div className="navbar-divider container"></div>

      {/* Row 2: Centered nav links */}
      <div className="navbar-bottom container">
        <button className="hamburger" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">
          <span className={`hamburger-line ${menuOpen ? 'active' : ''}`}></span>
          <span className={`hamburger-line ${menuOpen ? 'active' : ''}`}></span>
          <span className={`hamburger-line ${menuOpen ? 'active' : ''}`}></span>
        </button>
        <nav className={`nav-links ${menuOpen ? 'nav-links-open' : ''}`}>
          <button onClick={() => { onLogoClick(); setMenuOpen(false) }} className="nav-link">
            <span className="nav-link-text">Home</span>
          </button>
          <button onClick={() => { onProductsClick(); setMenuOpen(false) }} className="nav-link">
            <span className="nav-link-text">Shop</span>
          </button>
          <button onClick={() => { onSectionClick('new-arrivals'); setMenuOpen(false); }} className="nav-link">
            <span className="nav-link-text">New Arrivals</span>
          </button>
          <button onClick={() => { onSectionClick('categories'); setMenuOpen(false); }} className="nav-link">
            <span className="nav-link-text">Categories</span>
          </button>
          <button onClick={() => { onSectionClick('about'); setMenuOpen(false); }} className="nav-link">
            <span className="nav-link-text">About</span>
          </button>
          <button onClick={() => { onSectionClick('contact'); setMenuOpen(false); }} className="nav-link">
            <span className="nav-link-text">Contact</span>
          </button>
        </nav>
      </div>
    </header>
  )
}
