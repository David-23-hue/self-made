import React from 'react'
import { Link } from 'react-router-dom'

const Home = () => {
  return (
    <div>
      {/* Hero Section */}
      <section style={styles.hero}>
        <div style={styles.heroContent}>
          <h1 style={{ color: 'white', fontSize: '3rem', marginBottom: '1rem' }}>SELF MADE</h1>
          <p style={{ color: 'white', fontSize: '1.2rem', marginBottom: '1.5rem' }}>Crafted with intention. Built to last.</p>
          <Link to="/shop" style={styles.heroBtn}>
            Shop Now
          </Link>
        </div>
      </section>

      {/* Featured Section */}
      <section style={styles.featured}>
        <div style={styles.container}>
          <h2 style={{ textAlign: 'center', marginBottom: '3rem', color: '#4A5C6A', fontSize: '2rem' }}>Featured Collections</h2>
          
          <div style={styles.grid}>
            <div style={styles.card}>
              <div style={{ ...styles.cardImage, backgroundColor: '#6EA73B' }}></div>
              <h3 style={{ color: '#4A5C6A', marginBottom: '0.5rem' }}>Essentials</h3>
              <p style={{ color: '#9BA8AB', marginBottom: '1rem' }}>Timeless basics for your wardrobe</p>
              <Link to="/shop" style={styles.cardLink}>Explore →</Link>
            </div>
            
            <div style={styles.card}>
              <div style={{ ...styles.cardImage, backgroundColor: '#A78D78' }}></div>
              <h3 style={{ color: '#4A5C6A', marginBottom: '0.5rem' }}>Premium Collection</h3>
              <p style={{ color: '#9BA8AB', marginBottom: '1rem' }}>Luxury pieces for special moments</p>
              <Link to="/shop" style={styles.cardLink}>Explore →</Link>
            </div>
            
            <div style={styles.card}>
              <div style={{ ...styles.cardImage, backgroundColor: '#4A5C6A' }}></div>
              <h3 style={{ color: '#4A5C6A', marginBottom: '0.5rem' }}>Limited Edition</h3>
              <p style={{ color: '#9BA8AB', marginBottom: '1rem' }}>Exclusive designs, limited quantities</p>
              <Link to="/shop" style={styles.cardLink}>Explore →</Link>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section style={styles.benefits}>
        <div style={styles.container}>
          <div style={styles.benefitsGrid}>
            <div style={styles.benefit}>
              <h3>🚚 Free Shipping</h3>
              <p>On orders over $50</p>
            </div>
            <div style={styles.benefit}>
              <h3>↩️ Easy Returns</h3>
              <p>30-day return policy</p>
            </div>
            <div style={styles.benefit}>
              <h3>🔒 Secure Payment</h3>
              <p>100% secure transactions</p>
            </div>
            <div style={styles.benefit}>
              <h3>💬 Support</h3>
              <p>24/7 customer service</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

const styles = {
  hero: {
    backgroundColor: '#4A5C6A',
    color: 'white',
    padding: '6rem 2rem',
    textAlign: 'center',
    backgroundImage: 'linear-gradient(135deg, #4A5C6A 0%, #6EA73B 100%)'
  },
  heroContent: {
    maxWidth: '600px',
    margin: '0 auto'
  },
  heroBtn: {
    display: 'inline-block',
    backgroundColor: '#6EA73B',
    color: 'white',
    padding: '1rem 2rem',
    borderRadius: '4px',
    marginTop: '1.5rem',
    fontWeight: '600',
    transition: 'background-color 0.3s',
    textDecoration: 'none'
  },
  featured: {
    padding: '4rem 2rem',
    backgroundColor: '#FFFFFF'
  },
  container: {
    maxWidth: '1200px',
    margin: '0 auto'
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
    gap: '2rem'
  },
  card: {
    textAlign: 'center',
    padding: '1.5rem',
    borderRadius: '8px',
    transition: 'transform 0.3s',
    cursor: 'pointer'
  },
  cardImage: {
    height: '200px',
    borderRadius: '8px',
    marginBottom: '1rem'
  },
  cardLink: {
    color: '#6EA73B',
    fontWeight: '600',
    textDecoration: 'none',
    transition: 'color 0.3s'
  },
  benefits: {
    padding: '4rem 2rem',
    backgroundColor: '#9BA8AB',
    color: 'white'
  },
  benefitsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
    gap: '2rem'
  },
  benefit: {
    textAlign: 'center',
    padding: '1.5rem'
  }
}

export default Home
