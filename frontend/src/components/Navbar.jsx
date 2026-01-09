import React, { useState } from 'react'
import { Link } from 'react-router-dom'

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <nav style={styles.navbar}>
      <div style={styles.container}>
        <Link to="/" style={styles.logo}>
          <h1 style={{ fontSize: '1.8rem', margin: 0 }}>SELF MADE</h1>
        </Link>
        
        <div style={styles.navLinks}>
          <Link to="/" style={styles.link}>Home</Link>
          <Link to="/shop" style={styles.link}>Shop</Link>
          <Link to="/account" style={styles.link}>Account</Link>
          <Link to="/cart" style={styles.cartLink}>
            Cart
          </Link>
        </div>
      </div>
    </nav>
  )
}

const styles = {
  navbar: {
    backgroundColor: '#4A5C6A',
    color: 'white',
    padding: '1rem 0',
    boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
  },
  container: {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '0 2rem',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center'
  },
  logo: {
    cursor: 'pointer'
  },
  navLinks: {
    display: 'flex',
    gap: '2rem',
    alignItems: 'center'
  },
  link: {
    color: 'white',
    fontSize: '1rem',
    transition: 'color 0.3s',
  },
  cartLink: {
    color: '#6EA73B',
    fontSize: '1rem',
    fontWeight: '600',
    padding: '0.5rem 1rem',
    border: '2px solid #6EA73B',
    borderRadius: '4px',
    transition: 'all 0.3s'
  }
}

export default Navbar
