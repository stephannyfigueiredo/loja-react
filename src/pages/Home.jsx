import { useEffect, useState } from 'react'
import CardProduto from '../components/CardProduto'
import { listarProdutos } from '../services/api'

function Home() {
  const [produtos, setProdutos] = useState([])

  // Executa uma vez quando a página abre
  useEffect(() => {
    listarProdutos().then(setProdutos)
  }, [])

  return (
    <main className="conteudo">
      <h2>Nossos Produtos</h2>
      <div className="grade-cards">
        {produtos.map((produto) => (
          <CardProduto key={produto.id} produto={produto} />
        ))}
      </div>
    </main>
  )
}

export default Home
