import { useMemo, useState } from 'react'
import { AppContext } from './AppContext'
import { products } from '../data/products'

function AppProvider({ children }) {
  const [signedIn, setSignedIn] = useState(false)
  const [userName, setUserName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [searchQuery, setSearchQuery] = useState('')
  const [cart, setCart] = useState([])
  const [orders, setOrders] = useState([])
  const [orderProduct, setOrderProduct] = useState(null)
  const [orderAddress, setOrderAddress] = useState('')
  const [orderPhone, setOrderPhone] = useState('')
  const [orderQuantity, setOrderQuantity] = useState(1)
  const [theme, setTheme] = useState('white')

  const filteredProducts = useMemo(
    () =>
      products.filter(
        (product) =>
          product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          product.category.toLowerCase().includes(searchQuery.toLowerCase()),
      ),
    [searchQuery],
  )

  const login = ({ name, email: userEmail, password: userPassword }) => {
    if (!name || !userEmail || !userPassword) {
      return false
    }
    setUserName(name)
    setEmail(userEmail)
    setPassword(userPassword)
    setSignedIn(true)
    return true
  }

  const register = login

  const signOut = () => {
    setSignedIn(false)
    setUserName('')
    setEmail('')
    setPassword('')
    setCart([])
    setOrders([])
    setOrderProduct(null)
    setSearchQuery('')
  }

  const addToCart = (product) => {
    if (!cart.some((item) => item.id === product.id)) {
      setCart([...cart, product])
    }
  }

  const startOrder = (product) => {
    setOrderProduct(product)
    setOrderAddress('')
    setOrderPhone('')
    setOrderQuantity(1)
  }

  const cancelOrder = (orderId) => {
    setOrders((current) => current.filter((order) => order.id !== orderId))
  }

  const submitOrder = (event) => {
    event.preventDefault()
    if (!orderProduct) return

    const newOrder = {
      id: Date.now(),
      product: orderProduct,
      quantity: orderQuantity,
      address: orderAddress,
      phone: orderPhone,
      date: new Date().toLocaleString(),
    }

    setOrders([newOrder, ...orders])
    setOrderProduct(null)
  }

  const value = {
    signedIn,
    theme,
    setTheme,
    userName,
    email,
    password,
    searchQuery,
    setSearchQuery,
    cart,
    orders,
    orderProduct,
    orderQuantity,
    orderAddress,
    orderPhone,
    addToCart,
    startOrder,
    setOrderProduct,
    setOrderQuantity,
    setOrderAddress,
    setOrderPhone,
    submitOrder,
    login,
    register,
    signOut,
    filteredProducts,
    products,
  }

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}

export default AppProvider
