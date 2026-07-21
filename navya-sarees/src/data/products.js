export const heroImages = {
  main: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?q=100&w=3840&auto=format&fit=crop",
  bg: "/assets/saree_green_kanjeevaram.png",
}

const defaultProducts = [
  { id: 1, name: "Banarasi Silk Saree", price: 15999, originalPrice: 21999, rating: 4.5, reviews: 128, image: "/assets/saree_red_banarasi.png", badge: "New", category: "Silk Sarees", fabric: "Silk Blend", color: "Red", type: "Banarasi", work: "Zari", inStock: true },
  { id: 2, name: "Kanjeevaram Silk Saree", price: 24999, originalPrice: 32999, rating: 4.8, reviews: 95, image: "/assets/saree_green_kanjeevaram.png", badge: "Best Seller", category: "Festival Collection", fabric: "Silk Blend", color: "Green", type: "Kanjeevaram", work: "Woven", inStock: true },
  { id: 3, name: "Paithani Cotton Saree", price: 8999, originalPrice: 12999, rating: 4.3, reviews: 210, image: "/assets/saree_yellow_paithani.png", badge: "Sale", category: "Cotton Sarees", fabric: "Cotton", color: "Yellow", type: "Paithani", work: "Woven", inStock: true },
  { id: 4, name: "Chiffon Party Wear Saree", price: 6999, originalPrice: 9999, rating: 4.6, reviews: 167, image: "/assets/saree_blue_chiffon.png", badge: "New", category: "Party Wear", fabric: "Chiffon", color: "Blue", type: "Plain", work: "Embroidery", inStock: true },
  { id: 5, name: "Handloom Cotton Saree", price: 4999, originalPrice: 7499, rating: 4.2, reviews: 88, image: "/assets/saree_red_banarasi.png", badge: "", category: "Daily Wear", fabric: "Cotton", color: "Orange", type: "Patola", work: "Woven", inStock: true },
  { id: 6, name: "Tissue Silk Bridal Saree", price: 34999, originalPrice: 45999, rating: 4.9, reviews: 54, image: "/assets/saree_red_banarasi.png", badge: "Premium", category: "Bridal Collection", fabric: "Tissue Silk", color: "Pink", type: "Kanjeevaram", work: "Zari", inStock: true },
  { id: 7, name: "Georgette Printed Saree", price: 3999, originalPrice: 5999, rating: 4.1, reviews: 312, image: "/assets/saree_blue_chiffon.png", badge: "Sale", category: "Party Wear", fabric: "Chiffon", color: "Purple", type: "Printed", work: "Printed", inStock: true },
  { id: 8, name: "Banarasi Handloom Saree", price: 12999, originalPrice: 18999, rating: 4.7, reviews: 73, image: "/assets/saree_black_bandhani.png", badge: "", category: "Festival Collection", fabric: "Silk Blend", color: "Black", type: "Bandhani", work: "Embroidery", inStock: false },
]

const savedProducts = typeof window !== 'undefined' ? localStorage.getItem('navya_products') : null;
let parsedProducts = defaultProducts;
if (savedProducts) {
  try {
    parsedProducts = JSON.parse(savedProducts);
  } catch (e) {
    console.error('Failed to parse navya_products from localStorage', e);
  }
}
export const products = parsedProducts;

if (typeof window !== 'undefined' && !savedProducts) {
  localStorage.setItem('navya_products', JSON.stringify(defaultProducts));
}

export const categories = [
  { name: "Bridal Collection", image: "/assets/saree_red_banarasi.png", count: "120+ Designs" },
  { name: "Silk Sarees", image: "/assets/saree_red_banarasi.png", count: "200+ Designs" },
  { name: "Cotton Sarees", image: "/assets/saree_yellow_paithani.png", count: "180+ Designs" },
  { name: "Party Wear", image: "/assets/saree_blue_chiffon.png", count: "150+ Designs" },
  { name: "Daily Wear", image: "/assets/saree_red_banarasi.png", count: "300+ Designs" },
  { name: "Festival Collection", image: "/assets/saree_green_kanjeevaram.png", count: "90+ Designs" },
]

export const trending = [
  { id: 9, name: "Kanjeevaram Silk", price: 24999, originalPrice: 32999, image: "/assets/saree_green_kanjeevaram.png", badge: "Hot", fabric: "Silk Blend", category: "Saree", color: "Green", type: "Kanjeevaram", work: "Woven", inStock: true, rating: 4.8, reviews: 95 },
  { id: 10, name: "Banarasi Handloom", price: 18999, originalPrice: 25999, image: "/assets/saree_red_banarasi.png", badge: "Trending", fabric: "Silk Blend", category: "Saree", color: "Red", type: "Banarasi", work: "Zari", inStock: true, rating: 4.7, reviews: 73 },
  { id: 11, name: "Paithani Classic", price: 12999, originalPrice: 17999, image: "/assets/saree_yellow_paithani.png", badge: "Top Rated", fabric: "Cotton", category: "Saree", color: "Yellow", type: "Paithani", work: "Woven", inStock: true, rating: 4.3, reviews: 210 },
  { id: 12, name: "Chiffon Party", price: 6999, originalPrice: 9999, image: "/assets/saree_blue_chiffon.png", badge: "Popular", fabric: "Chiffon", category: "Ready to Wear", color: "Blue", type: "Plain", work: "Embroidery", inStock: false, rating: 4.6, reviews: 167 },
  { id: 13, name: "Handloom Cotton", price: 4999, originalPrice: 7499, image: "/assets/saree_red_banarasi.png", badge: "Sale", fabric: "Cotton", category: "Saree", color: "Orange", type: "Patola", work: "Woven", inStock: false, rating: 4.2, reviews: 88 },
  { id: 14, name: "Bridal Tissue Silk", price: 34999, originalPrice: 45999, image: "/assets/saree_red_banarasi.png", badge: "Premium", fabric: "Tissue Silk", category: "Saree", color: "Pink", type: "Kanjeevaram", work: "Zari", inStock: true, rating: 4.9, reviews: 54 },
]

export const shopByVideos = [
  { title: "How to Drape a Silk Saree", thumbnail: "/assets/saree_red_banarasi.png", duration: "4:32", views: "12.5k" },
  { title: "Latest Bridal Looks 2026", thumbnail: "/assets/saree_red_banarasi.png", duration: "6:15", views: "28.3k" },
  { title: "Cotton Saree Styling", thumbnail: "/assets/saree_yellow_paithani.png", duration: "3:48", views: "9.2k" },
  { title: "Party Wear Saree Guide", thumbnail: "/assets/saree_blue_chiffon.png", duration: "5:20", views: "15.7k" },
]

export const occasions = [
  { name: "Wedding", image: "/assets/saree_red_banarasi.png" },
  { name: "Festival", image: "/assets/saree_green_kanjeevaram.png" },
  { name: "Party Wear", image: "/assets/saree_red_banarasi.png" },
  { name: "Casual", image: "/assets/saree_yellow_paithani.png" },
]

export const fabrics = [
  { name: "Silk", image: "/assets/saree_black_bandhani.png" },
  { name: "Cotton", image: "/assets/saree_red_banarasi.png" },
  { name: "Chiffon", image: "/assets/saree_blue_chiffon.png" },
  { name: "Tissue Silk", image: "/assets/saree_red_banarasi.png" },
]

export const pdpImages = {
  1: ["/assets/saree_red_banarasi.png","/assets/saree_red_banarasi.png","/assets/saree_red_banarasi.png"],
  2: ["/assets/saree_green_kanjeevaram.png","/assets/saree_green_kanjeevaram.png","/assets/saree_green_kanjeevaram.png"],
  3: ["/assets/saree_yellow_paithani.png","/assets/saree_yellow_paithani.png","/assets/saree_yellow_paithani.png"],
  4: ["/assets/saree_blue_chiffon.png","/assets/saree_blue_chiffon.png","/assets/saree_blue_chiffon.png"],
  5: ["/assets/saree_red_banarasi.png","/assets/saree_red_banarasi.png","/assets/saree_red_banarasi.png"],
  6: ["/assets/saree_red_banarasi.png","/assets/saree_red_banarasi.png","/assets/saree_red_banarasi.png"],
  7: ["/assets/saree_blue_chiffon.png","/assets/saree_blue_chiffon.png","/assets/saree_blue_chiffon.png"],
  8: ["/assets/saree_black_bandhani.png","/assets/saree_black_bandhani.png","/assets/saree_black_bandhani.png"],
}

