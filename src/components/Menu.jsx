import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

function Menu() {
  const { usuario, sair } = useAuth()
  const navigate = useNavigate()

  function handleSair() {
    sair()
    navigate('/')
  }

  return (
    <header className="menu">
      <h1 className="logo">Loja React</h1>
      <nav>
        <ul>
          <li><Link to="/">Home</Link></li>

          {/* Só aparece para o administrador */}
          {usuario?.perfil === 'adm' && <li><Link to="/admin">Administração</Link></li>}

          {/* Só aparece para o usuário comum */}
          {usuario?.perfil === 'user' && <li><Link to="/usuario">Minha Área</Link></li>}

          {usuario ? (
            <li><button onClick={handleSair}>Sair ({usuario.login})</button></li>
          ) : (
            <li><Link to="/login">Login</Link></li>
          )}
        </ul>
      </nav>
    </header>
  )
}

export default Menu
