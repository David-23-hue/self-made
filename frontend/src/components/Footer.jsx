import React from 'react'

const Footer = () => {
  return (
    <footer style={styles.footer}>
      <div style={styles.container}>
        <div style={styles.column}>
          <h4 style={styles.title}>SELF MADE</h4>
          <p>Crafted with intention.<br />Built to last.</p>
        </div>
        
        <div style={styles.column}>
          <h4 style={styles.title}>Quick Links</h4>
          <ul style={styles.list}>
            <li><a href="/" style={styles.link}>Home</a></li>
            <li><a href="/shop" style={styles.link}>Shop</a></li>
            <li><a href="/account" style={styles.link}>Account</a></li>
          </ul>
        </div>
        
        <div style={styles.column}>
          <h4 style={styles.title}>Contact</h4>
          <p>Email: info@selfmade.com<br />
          Phone: (000) 000-0000</p>
        </div>
        
        <div style={styles.column}>
          <h4 style={styles.title}>Follow Us</h4>
          <div style={styles.socials}>
            <a href="#" style={styles.social}>Instagram</a>
            <a href="#" style={styles.social}>Twitter</a>
            <a href="#" style={styles.social}>Facebook</a>
          </div>
        </div>
      </div>
      
      <div style={styles.bottom}>
        <p>&copy; 2026 SELF MADE. All rights reserved.</p>
      </div>
    </footer>
  )
}

const styles = {
  footer: {
    backgroundColor: '#4A5C6A',
    color: '#9BA8AB',
    padding: '2rem 0 0'
  },
  container: {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '2rem',
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
    gap: '2rem'
  },
  column: {
    color: '#9BA8AB'
  },
  title: {
    color: '#6EA73B',
    fontSize: '1rem',
    fontWeight: '600',
    marginBottom: '0.5rem'
  },
  list: {
    listStyle: 'none'
  },
  link: {
    color: '#9BA8AB',
    textDecoration: 'none',
    transition: 'color 0.3s'
  },
  socials: {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.5rem'
  },
  social: {
    color: '#9BA8AB',
    textDecoration: 'none',
    transition: 'color 0.3s'
  },
  bottom: {
    textAlign: 'center',
    padding: '1.5rem 2rem',
    borderTop: '1px solid #6EA73B',
    color: '#9BA8AB'
  }
}

export default Footer
