import { Navigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

// Protege uma página: só deixa entrar quem tem o perfil certo
function RotaProtegida({ perfil, children }) {
  const { usuario } = useAuth()

  // Não está logado? Vai para o login
  if (!usuario) {
    return <Navigate to="/login" />
  }

  // Está logado, mas com o perfil errado? Volta para a home
  if (usuario.perfil !== perfil) {
    return <Navigate to="/" />
  }

  return children
}

export default RotaProtegida
