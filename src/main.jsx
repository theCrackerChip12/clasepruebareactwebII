import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import {BrowserRouter, Routes, Route} from "react-router-dom"

import Inicio from "./Inicio.jsx"
import Contacto from "./Contacto.jsx"
import Navegador from "./componentes/Navegador.jsx"

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <Navegador/>
      <Routes>
        <Route path="/" element={<Inicio/>}></Route>
        <Route path="/contacto" element={<Contacto/>}></Route>
        <Route path="*" element={<h1>Pagina no encontrada</h1>}></Route>
      </Routes>
    </BrowserRouter>
  </StrictMode>,
)
