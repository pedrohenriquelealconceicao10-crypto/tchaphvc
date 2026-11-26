import { SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY, TABELA } from "./config.js";

const ENDPOINT = `${SUPABASE_URL}/rest/v1/${TABELA}`;

function cabecalhos(extra = {}) {
  return {
    apikey: SUPABASE_PUBLISHABLE_KEY,
    "Content-Type": "application/json",
    ...extra,
  };
}

async function requisicao(url, opcoes = {}) {
  let resposta;

  try {
    resposta = await fetch(url, opcoes);
  } catch (erro) {
    throw new Error(
      "Falha de conexão. Confira a URL, a chave do Supabase e sua internet. Abra o projeto pelo Live Server."
    );
  }

  const texto = await resposta.text();

  let dados = null;

  if (texto) {
    try {
      dados = JSON.parse(texto);
    } catch {
      dados = texto;
    }
  }

  if (!resposta.ok) {
    const detalhe =
      typeof dados === "string"
        ? dados
        : dados?.message || dados?.details || JSON.stringify(dados);

    throw new Error(`Erro ${resposta.status}: ${detalhe}`);
  }

  return dados;
}

// CONSULTAR TODOS OS LIVROS
export async function listarLivros() {
  return (
    (await requisicao(`${ENDPOINT}?select=id,nome,autor,genero&order=id.asc`, {
      method: "GET",
      headers: cabecalhos(),
    })) || []
  );
}

// CONSULTAR UM LIVRO PELO ID
export async function buscarLivro(id) {
  const dados = await requisicao(
    `${ENDPOINT}?id=eq.${encodeURIComponent(id)}&select=id,nome,autor,genero`,
    {
      method: "GET",
      headers: cabecalhos(),
    }
  );

  return dados?.[0] || null;
}

// CADASTRAR LIVRO
export async function cadastrarLivro(livro) {
  return (
    (await requisicao(ENDPOINT, {
      method: "POST",
      headers: cabecalhos({
        Prefer: "return=representation",
      }),
      body: JSON.stringify(livro),
    })) || []
  );
}

// EDITAR LIVRO
export async function atualizarLivro(id, livro) {
  return (
    (await requisicao(`${ENDPOINT}?id=eq.${encodeURIComponent(id)}`, {
      method: "PATCH",
      headers: cabecalhos({
        Prefer: "return=representation",
      }),
      body: JSON.stringify(livro),
    })) || []
  );
}

// EXCLUIR LIVRO
export async function excluirLivro(id) {
  return (
    (await requisicao(`${ENDPOINT}?id=eq.${encodeURIComponent(id)}`, {
      method: "DELETE",
      headers: cabecalhos({
        Prefer: "return=representation",
      }),
    })) || []
  );
}
