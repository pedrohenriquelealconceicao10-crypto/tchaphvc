import { buscarLivro, atualizarLivro } from "./api.js";

const form = document.querySelector("#formLivro");

const mensagem = document.querySelector("#mensagem");

const botaoBuscar = document.querySelector("#buscar");

const statusEdicao = document.querySelector("#statusEdicao");

function informar(texto, tipo = "") {
  mensagem.textContent = texto;

  mensagem.className = `message ${tipo}`;
}

function liberarCampos(liberar) {
  for (const nome of ["nome", "autor", "genero"]) {
    form.elements.namedItem(nome).disabled = !liberar;
  }

  form.querySelector('[type="submit"]').disabled = !liberar;

  statusEdicao.textContent = liberar ? "Livro carregado" : "Aguardando busca";

  statusEdicao.classList.toggle("ready", liberar);
}

async function carregarPorId() {
  const id = form.elements.namedItem("id").value.trim();

  if (!id || Number(id) < 1) {
    informar("Digite um ID válido.", "error");

    return;
  }

  botaoBuscar.disabled = true;

  informar("Procurando livro...");

  try {
    const livro = await buscarLivro(id);

    if (!livro) {
      liberarCampos(false);

      informar("Nenhum livro encontrado com esse ID.", "error");

      return;
    }

    form.elements.namedItem("nome").value = livro.nome || "";

    form.elements.namedItem("autor").value = livro.autor || "";

    form.elements.namedItem("genero").value = livro.genero || "";

    liberarCampos(true);

    informar(
      `Registro #${livro.id} carregado. Agora você pode editar os dados.`,
      "success"
    );
  } catch (erro) {
    informar(`Erro ao buscar: ${erro.message}`, "error");
  } finally {
    botaoBuscar.disabled = false;
  }
}

if (form) {
  liberarCampos(false);

  botaoBuscar.addEventListener("click", carregarPorId);

  const idInicial = new URLSearchParams(location.search).get("id");

  if (idInicial) {
    form.elements.namedItem("id").value = idInicial;

    carregarPorId();
  }

  form.addEventListener("submit", async (evento) => {
    evento.preventDefault();

    const id = form.elements.namedItem("id").value.trim();

    const livro = {
      nome: form.elements.namedItem("nome").value.trim(),

      autor: form.elements.namedItem("autor").value.trim(),

      genero: form.elements.namedItem("genero").value.trim() || null,
    };

    const botao = form.querySelector('[type="submit"]');

    botao.disabled = true;

    informar("Salvando alterações...");

    try {
      const dados = await atualizarLivro(id, livro);

      if (!dados.length) {
        informar(
          "Nenhum livro foi alterado. Verifique o ID e as permissões.",
          "error"
        );
      } else {
        informar("Alterações salvas com sucesso!", "success");
      }
    } catch (erro) {
      informar(`Erro ao editar: ${erro.message}`, "error");
    } finally {
      botao.disabled = false;
    }
  });
}
