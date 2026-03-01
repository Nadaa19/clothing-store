import { createBrowserRouter , RouterProvider } from "react-router-dom"
import { useEffect } from "react"
import useAuth from "./zustand/authSlice"

import Layout from "./layout/Layout"
import Home from "./pages/Home"
import Women from "./pages/Women"
import Shop from "./pages/Shop"
import About from "./pages/About"
import Salla from "./pages/Salla"
import Liked from "./pages/Liked"
import Register from "./pages/auth/Register"
import Login from "./pages/auth/Login"
import Men from "./pages/Men"
import ProductDetails from "./pages/ProductDetails"

function App() {

  const initAuth = useAuth(state => state.initAuth)

  useEffect(() => {
    initAuth()
  }, [])

  const router = createBrowserRouter([
    {
      path: '/',
      element: <Layout />,
      children: [
        { path: '/', element: <Home /> },
        { path: 'men', element: <Men /> },
        { path: 'women', element: <Women /> },
        { path: 'shop', element: <Shop /> },
        { path: 'about', element: <About /> },
        { path: 'salla', element: <Salla /> },
        { path: 'liked', element: <Liked /> },
        { path: 'register', element: <Register /> },

        { path: 'login', element: <Login /> },
        { path: 'product/:id', element: <ProductDetails /> }
      ],
      errorElement: <div>Page Not Found</div>
    }
  ])

  return (
    <div>
      <RouterProvider router={router} />
    </div>
  )
}

export default App
