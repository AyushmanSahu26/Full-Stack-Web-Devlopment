import { useContext } from 'react'
import { AppContext } from '../context/AppContext'

function ProductCard({ product }) {
  const { cart, addToCart, startOrder } = useContext(AppContext)

  const isAdded = cart.some((item) => item.id === product.id)

  return (
    <div className="product-card">
      <div className="product-image">{product.name.slice(0, 2)}</div>
      <div className="product-info">
        <h3>{product.name}</h3>
        <p className="category">{product.category}</p>
        <p className="description">{product.description}</p>
        <div className="price-row">
          <span className="price">₹{product.price}</span>
          <span className="rating">⭐ {product.rating}</span>
        </div>
        <div className="card-actions">
          <button
            type="button"
            className={isAdded ? 'secondary' : 'primary'}
            onClick={() => addToCart(product)}
          >
            {isAdded ? 'Added to List' : 'Add to List'}
          </button>
          <button type="button" className="secondary" onClick={() => startOrder(product)}>
            Order Now
          </button>
        </div>
      </div>
    </div>
  )
}

export default ProductCard
