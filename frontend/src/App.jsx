import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Dashboard from './pages/Dashboard'
import Entertainment from './pages/Entertainment'
import Education from './pages/Education'
import Shop from './pages/Shop'
import ProductDetail from './pages/ProductDetail'
import Profile from './pages/Profile'
import MeshBackground from './components/MeshBackground'

function App() {
  return (
    <BrowserRouter>
      <MeshBackground />
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/entertainment" element={<Entertainment />} />
        <Route path="/education" element={<Education />} />
        <Route path="/shop" element={<Shop />} />
        <Route path="/shop/product" element={<ProductDetail />} />
        <Route path="/profile" element={<Profile />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
