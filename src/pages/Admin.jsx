import { useEffect, useState } from 'react'
import {
  listarProdutos,
  criarProduto,
  atualizarProduto,
  excluirProduto,
} from '../services/api'

// Formulário vazio, usado para limpar os campos
const formVazio = { nome: '', descricao: '', preco: '', imagem: '' }

function Admin() {
  const [produtos, setProdutos] = useState([])
  const [form, setForm] = useState(formVazio)
  const [editandoId, setEditandoId] = useState(null)

  async function carregar() {
    const lista = await listarProdutos()
    setProdutos(lista)
  }

  useEffect(() => {
    carregar()
  }, [])

  // Atualiza o campo que foi digitado
  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  async function handleSubmit(e) {
    e.preventDefault()
    const produto = { ...form, preco: Number(form.preco) }

    if (editandoId) {
      await atualizarProduto(editandoId, produto) // PUT
    } else {
      await criarProduto(produto) // POST
    }

    setForm(formVazio)
    setEditandoId(null)
    carregar()
  }

  function handleEditar(produto) {
    setEditandoId(produto.id)
    setForm({
      nome: produto.nome,
      descricao: produto.descricao,
      preco: produto.preco,
      imagem: produto.imagem,
    })
  }

  async function handleExcluir(id) {
    if (window.confirm('Deseja excluir este produto?')) {
      await excluirProduto(id) // DELETE
      carregar()
    }
  }

  function handleCancelar() {
    setForm(formVazio)
    setEditandoId(null)
  }

  return (
    <main className="conteudo">
      <h2>Administração dos Produtos</h2>

      <form className="form-admin" onSubmit={handleSubmit}>
        <h3>{editandoId ? 'Editar produto' : 'Novo produto'}</h3>
        <input name="nome" placeholder="Nome" value={form.nome} onChange={handleChange} required />
        <input name="descricao" placeholder="Descrição" value={form.descricao} onChange={handleChange} required />
        <input name="preco" type="number" step="0.01" placeholder="Preço" value={form.preco} onChange={handleChange} required />
        <input name="imagem" placeholder="URL da imagem" value={form.imagem} onChange={handleChange} />
        <div className="botoes">
          <button type="submit">{editandoId ? 'Salvar alteração' : 'Cadastrar'}</button>
          {editandoId && <button type="button" onClick={handleCancelar}>Cancelar</button>}
        </div>
      </form>

      <table className="tabela">
        <thead>
          <tr>
            <th>ID</th>
            <th>Nome</th>
            <th>Preço</th>
            <th>Ações</th>
          </tr>
        </thead>
        <tbody>
          {produtos.map((p) => (
            <tr key={p.id}>
              <td>{p.id}</td>
              <td>{p.nome}</td>
              <td>R$ {Number(p.preco).toFixed(2)}</td>
              <td>
                <button onClick={() => handleEditar(p)}>Editar</button>
                <button className="btn-excluir" onClick={() => handleExcluir(p.id)}>Excluir</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </main>
  )
}

export default Admin
