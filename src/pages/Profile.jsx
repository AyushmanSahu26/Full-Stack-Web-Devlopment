import { useContext } from 'react'
import { AppContext } from '../context/AppContext'

function Profile() {
  const { userName, email, cart } = useContext(AppContext)

  return (
    <section className="profile-page">
      <div className="section-header">
        <h2>Profile</h2>
        <p>Manage your account and review saved items.</p>
      </div>
      <div className="profile-panel">
        <div>
          <p className="profile-label">Name</p>
          <p>{userName}</p>
        </div>
        <div>
          <p className="profile-label">Email</p>
          <p>{email}</p>
        </div>
        <div>
          <p className="profile-label">Saved list</p>
          <p>{cart.length} product(s)</p>
        </div>
      </div>
      {cart.length ? (
        <div className="cart-list">
          {cart.map((item) => (
            <div key={item.id} className="cart-item">
              <strong>{item.name}</strong>
              <span>₹{item.price}</span>
            </div>
          ))}
        </div>
      ) : (
        <p className="empty-state">Add products to your list to save them for later.</p>
      )}
    </section>
  )
}

export default Profile
