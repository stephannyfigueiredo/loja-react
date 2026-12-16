import { Routes, Route } from 'react-router-dom'
import { AuthProvider } from './context/AuthContext'
import Menu from './components/Menu'
import Rodape from './components/Rodape'
import RotaProtegida from './components/RotaProtegida'
import Home from './pages/Home'
import Login from './pages/Login'
import Admin from './pages/Admin'
import Usuario from './pages/Usuario'

function App() {
  return (
    <AuthProvider>
      <div className="pagina">
        <Menu />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route
            path="/admin"
            element={
              <RotaProtegida perfil="adm">
                <Admin />
              </RotaProtegida>
            }
          />
          <Route
            path="/usuario"
            element={
              <RotaProtegida perfil="user">
                <Usuario />
              </RotaProtegida>
            }
          />
        </Routes>
        <Rodape />
      </div>
    </AuthProvider>
  )
}

export default App
