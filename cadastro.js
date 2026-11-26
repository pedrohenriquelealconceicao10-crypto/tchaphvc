import { cadastrarLivro } from "./api.js";

const form = document.querySelector("#formLivro");
const mensagem = document.querySelector("#mensagem");

function mostrarMensagem(texto, tipo = "") {
  mensagem.textContent = texto;
  mensagem.className = `message ${tipo}`;
}

if (form) {
  form.addEventListener("submit", async (evento) => {
    evento.preventDefault();

    const livro = {
      nome: form.elements.namedItem("nome").value.trim(),

      autor: form.elements.namedItem("autor").value.trim(),

      genero: form.elements.namedItem("genero").value.trim() || null,
    };

    if (!livro.nome || !livro.autor) {
      mostrarMensagem("Preencha o título e o autor.", "error");

      return;
    }

    const botao = form.querySelector('[type="submit"]');

    botao.disabled = true;

    mostrarMensagem("Salvando livro...");

    try {
      await cadastrarLivro(livro);

      mostrarMensagem(
        "Livro cadastrado! Ele já faz parte do seu acervo.",
        "success"
      );

      form.reset();
    } catch (erro) {
      mostrarMensagem(`Não foi possível cadastrar: ${erro.message}`, "error");
    } finally {
      botao.disabled = false;
    }
  });
}
