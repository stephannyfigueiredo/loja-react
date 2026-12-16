import { useAuth } from '../context/AuthContext'

function Usuario() {
  const { usuario } = useAuth()

  return (
    <main className="conteudo">
      <div className="painel-usuario">
        <h2>Olá, {usuario.login}!</h2>
        <p>Bem-vindo(a) à sua área de usuário.</p>
        <p><strong>ID:</strong> {usuario.id}</p>
        <p><strong>Perfil:</strong> {usuario.perfil}</p>
      </div>
    </main>
  )
}

export default Usuario
