import { useContext } from 'react'
import { NavLink, Outlet, useNavigate } from 'react-router-dom'
import { AppContext } from '../context/AppContext'
import OrderModal from './OrderModal'

function AppLayout() {
  const {
    userName,
    searchQuery,
    setSearchQuery,
    orderProduct,
    signOut,
    theme,
    setTheme,
  } = useContext(AppContext)
  const navigate = useNavigate()

  const handleSearchSubmit = (event) => {
    event.preventDefault()
    if (searchQuery.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchQuery.trim())}`)
    }
  }

  return (
    <div className={`app-shell theme-${theme}`}>
      <header className="app-header">
        <div>
          <p className="brand">FlipKart Lite</p>
          <h1>Shop everything in one place</h1>
        </div>
        <div className="header-actions">
          <span>Hello, {userName || 'Customer'}</span>
          <button type="button" className="secondary small" onClick={() => { signOut(); navigate('/login') }}>
            Logout
          </button>
        </div>
      </header>

      <div className="theme-toolbar">
        <label>
          Theme
          <select value={theme} onChange={(event) => setTheme(event.target.value)}>
            <option value="white">White</option>
            <option value="light-orange">Light Orange</option>
            <option value="orange">Orange</option>
          </select>
        </label>
      </div>

      <form className="search-bar" onSubmit={handleSearchSubmit}>
        <input
          type="search"
          placeholder="Search products, mobiles, fashion..."
          value={searchQuery}
          onChange={(event) => setSearchQuery(event.target.value)}
        />
      </form>

      <nav className="main-nav">
        <NavLink to="/" className={({ isActive }) => (isActive ? 'nav-button active' : 'nav-button')} end>
          Home
        </NavLink>
        <NavLink to="/explore" className={({ isActive }) => (isActive ? 'nav-button active' : 'nav-button')}>
          Explore
        </NavLink>
        <NavLink to="/orders" className={({ isActive }) => (isActive ? 'nav-button active' : 'nav-button')}>
          Your Order
        </NavLink>
        <NavLink to="/profile" className={({ isActive }) => (isActive ? 'nav-button active' : 'nav-button')}>
          Profile
        </NavLink>
      </nav>

      <main className="page-content">
        <Outlet />
      </main>

      {orderProduct && <OrderModal />}
    </div>
  )
}

export default AppLayout
