import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout.jsx'
import Home from './pages/Home.jsx'
import MenuPage from './pages/MenuPage.jsx'
import NotFound from './pages/NotFound.jsx'
import AvisoLegal from './pages/AvisoLegal.jsx'
import Privacidad from './pages/Privacidad.jsx'
import Cookies from './pages/Cookies.jsx'
import Alergenos from './pages/Alergenos.jsx'


export default function App() {

  return (
   <Routes>
      <Route path="/" element={<Layout />} >    
        <Route index element={<Home />} />
        <Route path="menu" element={<MenuPage />} />
        <Route path="/aviso-legal" element={<AvisoLegal />} />
        <Route path="/privacidad" element={<Privacidad />} />
        <Route path="/cookies" element={<Cookies />} />
        <Route path="/alergenos" element={<Alergenos />} />
        <Route path="*" element={<NotFound />} />
      </Route>

    </Routes>
  )
}
