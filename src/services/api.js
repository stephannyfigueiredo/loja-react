// Endereço do JSON Server
// No computador usa localhost:3001.
// Na Vercel usa o valor da variável de ambiente VITE_API_URL.
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001'

// ---------- LOGIN ----------
// Busca na lista "usuarios" quem tem o login e a senha informados
export async function fazerLogin(login, senha) {
  const resposta = await fetch(`${API_URL}/usuarios?login=${login}&senha=${senha}`)
  const lista = await resposta.json()
  // Se a lista vier vazia, login ou senha estão errados
  return lista.length > 0 ? lista[0] : null
}

// ---------- PRODUTOS ----------
// GET - lista todos os produtos
export async function listarProdutos() {
  const resposta = await fetch(`${API_URL}/produtos`)
  return resposta.json()
}

// POST - cria um produto novo
export async function criarProduto(produto) {
  const resposta = await fetch(`${API_URL}/produtos`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(produto),
  })
  return resposta.json()
}

// PUT - altera um produto existente
export async function atualizarProduto(id, produto) {
  const resposta = await fetch(`${API_URL}/produtos/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(produto),
  })
  return resposta.json()
}

// DELETE - remove um produto
export async function excluirProduto(id) {
  await fetch(`${API_URL}/produtos/${id}`, { method: 'DELETE' })
}
