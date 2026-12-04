import { useState } from 'react'
import 'bootstrap/dist/css/bootstrap.min.css'
import './App.css'
import NavBar from './components/NavBar'
import HeroCarousel from './components/HeroCarousel'
import Products from './components/Products'
import Footer from './components/Footer'

function App() {
  const [cartCount, setCartCount] = useState(0)

  const handleAddToCart = () => setCartCount((count) => count + 1)

  return (
    <div className="ms-app">
      <NavBar cartCount={cartCount} />
      <HeroCarousel />
      <main>
        <Products onAddToCart={handleAddToCart} />
      </main>
      <Footer />
    </div>
  )
}

export default App
