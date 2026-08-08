import { useContext } from 'react'
import { Navigate } from 'react-router-dom'
import { AppContext } from '../context/AppContext'

function ProtectedRoute({ children }) {
  const { signedIn } = useContext(AppContext)
  return signedIn ? children : <Navigate to="/login" replace />
}

export default ProtectedRoute
