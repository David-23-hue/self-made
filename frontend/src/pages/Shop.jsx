import React, { useState, useEffect } from 'react'
import axios from 'axios'

const Shop = () => {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [filter, setFilter] = useState('all')

  useEffect(() => {
    fetchProducts()
  }, [])

  const fetchProducts = async () => {
    try {
      const response = await axios.get('/api/products')
      setProducts(response.data)
    } catch (err) {
      setError('Failed to load products')
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  if (loading) return <div className="loading">Loading products...</div>
  if (error) return <div className="error">{error}</div>

  return (
    <div style={styles.shop}>
      <div style={styles.container}>
        <h1 style={{ marginBottom: '2rem' }}>Shop SELF MADE</h1>
        
        {/* Filters */}
        <div style={styles.filters}>
          <button 
            style={{
              ...styles.filterBtn,
              backgroundColor: filter === 'all' ? '#6EA73B' : '#9BA8AB'
            }}
            onClick={() => setFilter('all')}
          >
            All Products
          </button>
          <button 
            style={{
              ...styles.filterBtn,
              backgroundColor: filter === 'dresses' ? '#6EA73B' : '#9BA8AB'
            }}
            onClick={() => setFilter('dresses')}
          >
            Dresses
          </button>
          <button 
            style={{
              ...styles.filterBtn,
              backgroundColor: filter === 'tops' ? '#6EA73B' : '#9BA8AB'
            }}
            onClick={() => setFilter('tops')}
          >
            Tops
          </button>
          <button 
            style={{
              ...styles.filterBtn,
              backgroundColor: filter === 'bottoms' ? '#6EA73B' : '#9BA8AB'
            }}
            onClick={() => setFilter('bottoms')}
          >
            Bottoms
          </button>
        </div>

        {/* Products Grid */}
        <div style={styles.grid}>
          {products.map(product => (
            <div key={product._id} style={styles.productCard}>
              <img 
                src={product.image} 
                alt={product.name}
                style={styles.productImage}
              />
              <h3>{product.name}</h3>
              <p style={styles.category}>{product.category}</p>
              <p style={styles.description}>{product.description}</p>
              <div style={styles.priceSection}>
                <span style={styles.price}>${product.price.toFixed(2)}</span>
                <button style={styles.addBtn}>Add to Cart</button>
              </div>
            </div>
          ))}
        </div>

        {products.length === 0 && (
          <p style={{ textAlign: 'center', padding: '2rem' }}>
            No products found. Check back soon!
          </p>
        )}
      </div>
    </div>
  )
}

const styles = {
  shop: {
    padding: '2rem',
    minHeight: '80vh'
  },
  container: {
    maxWidth: '1200px',
    margin: '0 auto'
  },
  filters: {
    display: 'flex',
    gap: '1rem',
    marginBottom: '2rem',
    flexWrap: 'wrap'
  },
  filterBtn: {
    color: 'white',
    padding: '0.5rem 1rem',
    borderRadius: '4px',
    cursor: 'pointer',
    transition: 'background-color 0.3s',
    border: 'none'
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))',
    gap: '2rem'
  },
  productCard: {
    border: '1px solid #9BA8AB',
    borderRadius: '8px',
    padding: '1rem',
    transition: 'transform 0.3s, box-shadow 0.3s',
    cursor: 'pointer'
  },
  productImage: {
    width: '100%',
    height: '300px',
    objectFit: 'cover',
    borderRadius: '8px',
    marginBottom: '1rem'
  },
  category: {
    color: '#6EA73B',
    fontSize: '0.85rem',
    fontWeight: '600',
    marginBottom: '0.5rem'
  },
  description: {
    fontSize: '0.9rem',
    color: '#9BA8AB',
    marginBottom: '1rem'
  },
  priceSection: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center'
  },
  price: {
    fontSize: '1.5rem',
    fontWeight: '700',
    color: '#4A5C6A'
  },
  addBtn: {
    backgroundColor: '#6EA73B',
    color: 'white',
    padding: '0.5rem 1rem',
    borderRadius: '4px',
    border: 'none',
    cursor: 'pointer',
    transition: 'background-color 0.3s'
  }
}

export default Shop
