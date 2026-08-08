import { useContext } from 'react'
import { AppContext } from '../context/AppContext'
import ProductGrid from '../components/ProductGrid'

function Explore() {
  const { products } = useContext(AppContext)

  return (
    <section className="explore-page">
      <div className="section-header">
        <h2>Explore categories</h2>
        <p>Shop by product type and trending picks.</p>
      </div>
      <ProductGrid items={products} />
    </section>
  )
}

export default Explore
