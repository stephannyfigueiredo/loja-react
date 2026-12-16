import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { fazerLogin } from '../services/api'
import { useAuth } from '../context/AuthContext'

function Login() {
  const [login, setLogin] = useState('')
  const [senha, setSenha] = useState('')
  const [erro, setErro] = useState('')
  const { entrar } = useAuth()
  const navigate = useNavigate()

  async function handleSubmit(e) {
    e.preventDefault() // impede a página de recarregar
    setErro('')

    if (!login || !senha) {
      setErro('Preencha login e senha.')
      return
    }

    const usuario = await fazerLogin(login, senha)

    if (!usuario) {
      setErro('Login ou senha inválidos.')
      return
    }

    entrar(usuario)

    // Validação do perfil: cada um vai para sua página
    if (usuario.perfil === 'adm') {
      navigate('/admin')
    } else {
      navigate('/usuario')
    }
  }

  return (
    <main className="conteudo">
      <form className="form-login" onSubmit={handleSubmit}>
        <h2>Login</h2>
        <input
          type="text"
          placeholder="Login"
          value={login}
          onChange={(e) => setLogin(e.target.value)}
        />
        <input
          type="password"
          placeholder="Senha"
          value={senha}
          onChange={(e) => setSenha(e.target.value)}
        />
        {erro && <p className="erro">{erro}</p>}
        <button type="submit">Entrar</button>
      </form>
    </main>
  )
}

export default Login
