import { createContext, useContext, useState } from 'react'

// Cria o "contexto": um lugar para guardar quem está logado
const AuthContext = createContext()

export function AuthProvider({ children }) {
  // Ao abrir o site, tenta recuperar o usuário salvo no navegador
  const [usuario, setUsuario] = useState(() => {
    const salvo = localStorage.getItem('usuario')
    return salvo ? JSON.parse(salvo) : null
  })

  function entrar(dadosUsuario) {
    setUsuario(dadosUsuario)
    localStorage.setItem('usuario', JSON.stringify(dadosUsuario))
  }

  function sair() {
    setUsuario(null)
    localStorage.removeItem('usuario')
  }

  return (
    <AuthContext.Provider value={{ usuario, entrar, sair }}>
      {children}
    </AuthContext.Provider>
  )
}

// Atalho para usar o contexto em qualquer componente
// eslint-disable-next-line react-refresh/only-export-components
export function useAuth() {
  return useContext(AuthContext)
}
