import { listarLivros } from "./api.js";

const corpo = document.querySelector("#listaLivros");

const mensagem = document.querySelector("#mensagem");

const contador = document.querySelector("#contador");

const emptyState = document.querySelector("#emptyState");

const botaoAtualizar = document.querySelector("#atualizar");

function celula(texto, classe = "") {
  const td = document.createElement("td");

  td.textContent = texto ?? "Não informado";

  if (classe) {
    td.className = classe;
  }

  return td;
}

async function carregarLivros() {
  if (!corpo) return;

  corpo.replaceChildren();

  emptyState.hidden = true;

  mensagem.textContent = "Carregando registros...";

  mensagem.className = "message";

  botaoAtualizar.disabled = true;

  try {
    const livros = await listarLivros();

    contador.textContent = `${livros.length} ${
      livros.length === 1 ? "livro cadastrado" : "livros cadastrados"
    }`;

    if (livros.length === 0) {
      mensagem.textContent = "";

      emptyState.hidden = false;

      return;
    }

    for (const livro of livros) {
      const tr = document.createElement("tr");

      tr.append(
        celula(livro.id),
        celula(livro.nome, "book-title"),
        celula(livro.autor),
        celula(livro.genero || "Não informado")
      );

      const acoes = document.createElement("td");

      acoes.className = "table-actions";

      const editar = document.createElement("a");

      editar.className = "row-action";

      editar.href = `edit.html?id=${encodeURIComponent(livro.id)}`;

      editar.textContent = "Editar";

      const excluir = document.createElement("a");

      excluir.className = "row-action delete";

      excluir.href = `delet.html?id=${encodeURIComponent(livro.id)}`;

      excluir.textContent = "Excluir";

      acoes.append(editar, excluir);

      tr.append(acoes);

      corpo.append(tr);
    }

    mensagem.textContent = "Lista atualizada com sucesso.";

    mensagem.className = "message success";
  } catch (erro) {
    contador.textContent = "Não foi possível carregar os registros";

    mensagem.textContent = `Erro ao carregar: ${erro.message}`;

    mensagem.className = "message error";
  } finally {
    botaoAtualizar.disabled = false;
  }
}

botaoAtualizar?.addEventListener("click", carregarLivros);

carregarLivros();
