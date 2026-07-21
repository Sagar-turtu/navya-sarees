import { useState } from 'react'
import { products } from './data/products'
import Navbar from './components/Navbar'
import HeroBanner from './components/HeroBanner'
import NewArrivals from './components/NewArrivals'
import ShopByCategorySection from './components/ShopByCategorySection'
import TrendingSection from './components/TrendingSection'
import PromoBanner from './components/PromoBanner'
import ShopByVideo from './components/ShopByVideo'
import ProfilePage from './components/ProfilePage'
import ProductsPage from './components/ProductsPage'
import ProductDetail from './components/ProductDetail'
import CartDrawer from './components/CartDrawer'
import CartPage from './components/CartPage'
import WishlistDrawer from './components/WishlistDrawer'
import SearchModal from './components/SearchModal'
import ParticleBackground from './components/ParticleBackground'
import CustomerReviews from './components/CustomerReviews'
import AboutSection from './components/AboutSection'
import Footer from './components/Footer'
import CheckoutPage from './components/CheckoutPage'
import OrderConfirmation from './components/OrderConfirmation'
import AdminApp from './admin/AdminApp'
import './App.css'

export default function App() {
  const [currentPage, setCurrentPage] = useState('home')
  const [initialCategory, setInitialCategory] = useState(null)
  const [selectedProduct, setSelectedProduct] = useState(null)
  const [cartOpen, setCartOpen] = useState(false)
  const [cartItems, setCartItems] = useState([])
  const [cartPageOpen, setCartPageOpen] = useState(false)
  const [checkoutOpen, setCheckoutOpen] = useState(false)
  const [orderConfirmationOpen, setOrderConfirmationOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [wishlistOpen, setWishlistOpen] = useState(false)
  const [wishlistItems, setWishlistItems] = useState([])
  const [userOrders, setUserOrders] = useState([])

  const addToCart = (product, quantity = 1) => {
    setCartItems(prev => {
      const existing = prev.find(item => item.id === product.id)
      if (existing) {
        return prev.map(item =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        )
      }
      return [...prev, { ...product, quantity }]
    })
    setCartOpen(true)
  }

  const removeFromCart = (productId) => {
    setCartItems(prev => prev.filter(item => item.id !== productId))
  }

  const updateQuantity = (productId, quantity) => {
    if (quantity <= 0) {
      removeFromCart(productId)
      return
    }
    setCartItems(prev =>
      prev.map(item =>
        item.id === productId ? { ...item, quantity } : item
      )
    )
  }

  const toggleWishlist = (product) => {
    setWishlistItems(prev => {
      const exists = prev.find(item => item.id === product.id)
      if (exists) {
        return prev.filter(item => item.id !== product.id)
      }
      return [...prev, product]
    })
  }

  const openProduct = (product) => {
    setSelectedProduct(product)
    setCurrentPage('product')
  }

  const renderPage = () => {
    switch (currentPage) {
      case 'products':
        return (
          <ProductsPage
            onProductClick={openProduct}
            onAddToCart={addToCart}
            onToggleWishlist={toggleWishlist}
            wishlistItems={wishlistItems}
            initialCategory={initialCategory}
          />
        )
      case 'product':
        return (
          <ProductDetail
            product={selectedProduct}
            onBack={() => setCurrentPage('products')}
            onAddToCart={addToCart}
            onBuyNow={(product, quantity) => {
              addToCart(product, quantity);
              setCheckoutOpen(true);
            }}
            onToggleWishlist={toggleWishlist}
            isWishlisted={wishlistItems.some(w => w.id === selectedProduct?.id)}
          />
        )
      case 'profile':
        return (
          <ProfilePage 
            onLogout={() => setCurrentPage('home')} 
            wishlistItems={wishlistItems}
            userOrders={userOrders}
            onOpenWishlist={() => setWishlistOpen(true)}
          />
        )
      default:
        return (
          <>
            <HeroBanner onShopNow={() => { setInitialCategory(null); setCurrentPage('products') }} />
            <NewArrivals
              onProductClick={openProduct}
              onAddToCart={addToCart}
              onToggleWishlist={toggleWishlist}
              wishlistItems={wishlistItems}
            />
            <ShopByCategorySection onProductsClick={(cat) => { setInitialCategory(cat); setCurrentPage('products') }} />
            <TrendingSection 
              onAddToCart={addToCart} 
              onToggleWishlist={toggleWishlist}
              wishlistItems={wishlistItems}
            />
            <PromoBanner onExplore={() => openProduct(products[1])} />
            <ShopByVideo />
          </>
        )
    }
  }

  return (
    <div className="app">
      <ParticleBackground />
      <Navbar
        cartCount={cartItems.reduce((sum, item) => sum + item.quantity, 0)}
        wishlistCount={wishlistItems.length}
        onCartClick={() => setCartOpen(true)}
        onWishlistClick={() => setWishlistOpen(true)}
        onLogoClick={() => {
          setCurrentPage('home')
          setSelectedProduct(null)
        }}
        onProductsClick={() => { setInitialCategory(null); setCurrentPage('products') }}
        onSearchClick={() => setSearchOpen(true)}
        onProfileClick={() => setCurrentPage('profile')}
        isHomePage={currentPage === 'home'}
        onSectionClick={(sectionId) => {
          if (currentPage !== 'home') {
            setCurrentPage('home');
            setTimeout(() => {
              document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
            }, 100);
          } else {
            document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
          }
        }}
      />
      <main className="main-content">
        {renderPage()}
      </main>
      {!['profile', 'checkout', 'order-confirmation'].includes(currentPage) && (
        <>
          <CustomerReviews />
          <AboutSection />
        </>
      )}
      <Footer />

      <WishlistDrawer
        isOpen={wishlistOpen}
        onClose={() => setWishlistOpen(false)}
        wishlistItems={wishlistItems}
        onRemoveItem={(productId) => setWishlistItems(prev => prev.filter(item => item.id !== productId))}
        onAddToCart={addToCart}
      />

      <CartDrawer
        isOpen={cartOpen}
        onClose={() => setCartOpen(false)}
        cartItems={cartItems}
        onUpdateQuantity={updateQuantity}
        onRemoveItem={removeFromCart}
        onViewCart={() => {
          setCartOpen(false)
          setCartPageOpen(true)
        }}
      />

      <CartPage
        isOpen={cartPageOpen}
        cartItems={cartItems}
        onUpdateQuantity={updateQuantity}
        onRemoveItem={removeFromCart}
        onClose={() => setCartPageOpen(false)}
        onCheckout={() => {
          setCartPageOpen(false)
          setCheckoutOpen(true)
        }}
      />

      <SearchModal
        isOpen={searchOpen}
        onClose={() => setSearchOpen(false)}
        onProductClick={openProduct}
      />

      <CheckoutPage
        isOpen={checkoutOpen}
        onClose={() => setCheckoutOpen(false)}
        cartItems={cartItems}
        onConfirmOrder={() => {
          const newOrder = {
            id: `#NS-${Math.floor(1000 + Math.random() * 9000)}`,
            date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
            items: cartItems.reduce((sum, item) => sum + item.quantity, 0),
            total: cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0),
            status: "Processing",
            image: cartItems[0]?.image || "/assets/saree_red_banarasi.png"
          };
          setUserOrders(prev => [newOrder, ...prev]);
          setCheckoutOpen(false)
          setCartItems([])
          setOrderConfirmationOpen(true)
        }}
      />

      <OrderConfirmation
        isOpen={orderConfirmationOpen}
        onClose={() => {
          setOrderConfirmationOpen(false)
          setCurrentPage('home')
        }}
      />
    </div>
  )
}
