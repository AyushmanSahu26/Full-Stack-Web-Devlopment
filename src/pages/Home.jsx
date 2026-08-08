import { useContext } from 'react'
import { AppContext } from '../context/AppContext'
import ProductGrid from '../components/ProductGrid'

function Home() {
  const { products } = useContext(AppContext)

  return (
    <section className="home-page">
      <div className="section-header">
        <h2>Featured products</h2>
        <p>Quick find, easy order, fast delivery.</p>
      </div>
      <ProductGrid items={products} />
    </section>
  )
}

export default Home
