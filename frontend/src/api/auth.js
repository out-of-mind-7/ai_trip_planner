
import api from './axios'

export async function registerUser(email, password) {
  const response = await api.post('/auth/register', {
    email,
    password,
  })

  return response.data
}

export async function loginUser(email, password) {
  const formData = new URLSearchParams()

  formData.append('username', email)
  formData.append('password', password)

  const response = await api.post('/auth/login', formData, {
    headers: {
      'Content-Type': 'application/x-www-form-urlencoded',
    },
  })

  return response.data
}
