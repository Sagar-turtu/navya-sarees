import { useRef } from 'react'
import './CustomerReviews.css'

export default function CustomerReviews() {
  const scrollRef = useRef(null)

  const reviews = [
    {
      id: 1,
      name: "Priya Sharma",
      role: "Bride",
      content: "The Banarasi silk saree I bought for my wedding was absolutely breathtaking. The craftsmanship and attention to detail are unparalleled.",
      rating: 5,
      avatar: "P"
    },
    {
      id: 2,
      name: "Anjali Desai",
      role: "Verified Buyer",
      content: "Navya Sarees offers the most authentic Kanjeevaram collection. The gold zari work is pure magic. Their customer service is also exceptional.",
      rating: 5,
      avatar: "A"
    },
    {
      id: 3,
      name: "Meera Reddy",
      role: "Fashion Enthusiast",
      content: "I've purchased three sarees from their heritage collection. Every single piece feels like a royal heirloom. Highly recommended!",
      rating: 5,
      avatar: "M"
    },
    {
      id: 4,
      name: "Sneha Kapoor",
      role: "Verified Buyer",
      content: "The quality of the Paithani cotton is superb. Very comfortable yet so elegant. It perfectly matches the photos on the website.",
      rating: 4,
      avatar: "S"
    },
  ]

  return (
    <section className="reviews-section" id="reviews">
      <div className="container">
        <div className="reviews-header text-center">
          <span className="reviews-subtitle">Testimonials</span>
          <h2 className="reviews-title">Voices of <span className="text-accent">Elegance</span></h2>
        </div>

        <div className="reviews-scroll-container">
          <div className="reviews-track" ref={scrollRef}>
            {reviews.map((review) => (
              <div key={review.id} className="review-card">
                <div className="review-rating">
                  {[...Array(review.rating)].map((_, i) => (
                    <svg key={i} className="star-icon" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                    </svg>
                  ))}
                </div>
                <p className="review-content">"{review.content}"</p>
                <div className="review-author">
                  <div className="author-avatar">{review.avatar}</div>
                  <div className="author-info">
                    <h4>{review.name}</h4>
                    <span>{review.role}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
