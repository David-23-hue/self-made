import React from 'react'

const Cart = () => {
  return (
    <div style={styles.container}>
      <h1>Shopping Cart</h1>
      <p style={{ marginTop: '2rem' }}>Your cart is empty. Start shopping!</p>
    </div>
  )
}

const styles = {
  container: {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '2rem'
  }
}

export default Cart
