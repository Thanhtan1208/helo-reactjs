// Context = "biến toàn cục" của React: mọi component đọc được user đang đăng nhập qua useAuth()
import { createContext, useContext } from 'react'

export const AuthContext = createContext(null)

export const useAuth = () => useContext(AuthContext)
