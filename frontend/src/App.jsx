import { Route, Routes } from 'react-router'
import LayoutCentralizado from './layouts/LayoutCentralizado.jsx'
import LayoutLarguraFixa from './layouts/LayoutLarguraFixa.jsx'
import AssinarNewsletter from './pages/AssinarNewsletter.jsx'
import CadastrarProduto from './pages/CadastrarProduto.jsx'
import Home from './pages/Home.jsx'

export default function App() {
  return (
    <Routes>
      <Route element={<LayoutCentralizado />}>
        <Route path="/assinar-newsletter" element={<AssinarNewsletter />} />
        <Route path="/" element={<Home/>} />
      </Route>
      <Route element={<LayoutLarguraFixa />}>
        <Route path="/cadastrar-produto" element={<CadastrarProduto />} />
      </Route>
    </Routes>
  )
}