
import { useState } from 'react'
import { AuthContext } from './AuthContext'
import { loginUser } from '../api/auth'

export default function AuthProvider({ children }) {
  const [token, setToken] = useState(
    () => sessionStorage.getItem('access_token')
  )

  async function login(email, password) {
    const data = await loginUser(email, password)

    sessionStorage.setItem(
      'access_token',
      data.access_token
    )

    setToken(data.access_token)
  }

  function logout() {
    sessionStorage.removeItem('access_token')
    setToken(null)
  }

  return (
    <AuthContext.Provider
      value={{
        token,
        login,
        logout,
        isAuthenticated: Boolean(token),
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}
