import { excluirLivro } from "./api.js";

const form = document.querySelector("#formExcluir");

const mensagem = document.querySelector("#mensagem");

function informar(texto, tipo = "") {
  mensagem.textContent = texto;

  mensagem.className = `message ${tipo}`;
}

if (form) {
  const idInicial = new URLSearchParams(location.search).get("id");

  if (idInicial) {
    form.elements.namedItem("id").value = idInicial;
  }

  form.addEventListener("submit", async (evento) => {
    evento.preventDefault();

    const id = form.elements.namedItem("id").value.trim();

    if (!id || Number(id) < 1) {
      informar("Digite um ID válido.", "error");

      return;
    }

    const confirmar = confirm(
      `Tem certeza de que deseja excluir o livro de ID ${id}? Esta ação não pode ser desfeita.`
    );

    if (!confirmar) {
      return;
    }

    const botao = form.querySelector('[type="submit"]');

    botao.disabled = true;

    informar("Excluindo registro...");

    try {
      const dados = await excluirLivro(id);

      if (!dados.length) {
        informar(
          "Nenhum livro encontrado com esse ID, ou o banco não permitiu a exclusão.",
          "error"
        );
      } else {
        informar("Livro excluído com sucesso.", "success");

        form.reset();
      }
    } catch (erro) {
      informar(`Erro ao excluir: ${erro.message}`, "error");
    } finally {
      botao.disabled = false;
    }
  });
}
