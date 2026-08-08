import { useMemo } from 'react'
import { useSearchParams } from 'react-router-dom'
import { useContext } from 'react'
import { AppContext } from '../context/AppContext'
import ProductGrid from '../components/ProductGrid'

function SearchResults() {
  const [searchParams] = useSearchParams()
  const query = searchParams.get('q') || ''
  const { products } = useContext(AppContext)

  const matchedProducts = useMemo(() => {
    const lowerQuery = query.toLowerCase()
    return products.filter(
      (product) =>
        product.name.toLowerCase().includes(lowerQuery) ||
        product.category.toLowerCase().includes(lowerQuery),
    )
  }, [products, query])

  return (
    <section className="search-results">
      <div className="section-header">
        <h2>Search results for "{query}"</h2>
        <p>{matchedProducts.length} product(s) found</p>
      </div>
      {matchedProducts.length ? (
        <ProductGrid items={matchedProducts} />
      ) : (
        <p className="empty-state">No products match your search.</p>
      )}
    </section>
  )
}

export default SearchResults
