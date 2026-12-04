import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout.jsx'
import Home from './pages/Home.jsx'
import MenuPage from './pages/MenuPage.jsx'
import NotFound from './pages/NotFound.jsx'

export default function App() {

  return (
   <Routes>
      <Route path="/" element={<Layout />} >    
        <Route index element={<Home />} />
        <Route path="menu" element={<MenuPage />} />
        <Route path="*" element={<NotFound />} />
      </Route>

    </Routes>
  )
}
