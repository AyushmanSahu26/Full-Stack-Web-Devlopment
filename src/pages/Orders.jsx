import { useContext } from 'react'
import { AppContext } from '../context/AppContext'

function Orders() {
  const { orders, cancelOrder } = useContext(AppContext)

  return (
    <section className="orders-page">
      <div className="section-header">
        <h2>Your orders</h2>
        <p>Track recent purchases and shipping details.</p>
      </div>
      {orders.length ? (
        <div className="order-list">
          {orders.map((order) => (
            <div key={order.id} className="order-card">
              <div>
                <h3>{order.product.name}</h3>
                <p>{order.product.category}</p>
                <p>Qty: {order.quantity}</p>
                <p>Address: {order.address}</p>
                <p>Phone: {order.phone}</p>
                <p className="order-date">Ordered on {order.date}</p>
              </div>
              <div className="order-actions">
                <span className="order-price">₹{order.product.price * order.quantity}</span>
                <button type="button" className="secondary" onClick={() => cancelOrder(order.id)}>
                  Cancel
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <p className="empty-state">You have no orders yet. Order a product to see it here.</p>
      )}
    </section>
  )
}

export default Orders
