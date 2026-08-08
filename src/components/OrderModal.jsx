import { useContext } from 'react'
import { AppContext } from '../context/AppContext'

function OrderModal() {
  const {
    orderProduct,
    orderQuantity,
    orderAddress,
    orderPhone,
    setOrderQuantity,
    setOrderAddress,
    setOrderPhone,
    setOrderProduct,
    submitOrder,
  } = useContext(AppContext)

  if (!orderProduct) {
    return null
  }

  return (
    <div className="order-modal-overlay">
      <div className="order-modal">
        <div className="modal-header">
          <h2>Order {orderProduct.name}</h2>
          <button type="button" className="close-button" onClick={() => setOrderProduct(null)}>
            ✕
          </button>
        </div>
        <form onSubmit={submitOrder} className="order-form">
          <label>
            Quantity
            <input
              type="number"
              min="1"
              value={orderQuantity}
              onChange={(event) => setOrderQuantity(Number(event.target.value))}
            />
          </label>
          <label>
            Address
            <textarea
              value={orderAddress}
              onChange={(event) => setOrderAddress(event.target.value)}
              placeholder="Street, city, pincode"
            />
          </label>
          <label>
            Phone
            <input
              type="tel"
              value={orderPhone}
              onChange={(event) => setOrderPhone(event.target.value)}
              placeholder="Phone number"
            />
          </label>
          <button type="submit" className="primary full-width">
            Confirm order
          </button>
        </form>
      </div>
    </div>
  )
}

export default OrderModal
