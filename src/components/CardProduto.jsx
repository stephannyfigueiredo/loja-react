function CardProduto({ produto }) {
  return (
    <div className="card">
      <img src={produto.imagem} alt={produto.nome} />
      <h3>{produto.nome}</h3>
      <p>{produto.descricao}</p>
      <strong>R$ {Number(produto.preco).toFixed(2)}</strong>
    </div>
  )
}

export default CardProduto
