class SiteNav extends HTMLElement {
  connectedCallback() {
    const pagina = document.body.dataset.page;

    const links = [
      ["index.html", "Cadastrar", "cadastro"],
      ["ver.html", "Consultar", "consulta"],
      ["edit.html", "Editar", "editar"],
      ["delet.html", "Excluir", "excluir"],
    ];

    this.innerHTML = `
            <nav class="menu">
                ${links
                  .map(
                    ([url, nome, id]) => `
                    <a href="${url}"
                       ${pagina === id ? 'aria-current="page"' : ""}>
                        ${nome}
                    </a>
                `
                  )
                  .join("")}
            </nav>
        `;
  }
}

class SiteHeader extends HTMLElement {
  connectedCallback() {
    this.innerHTML = `
            <header class="cabecalho">
                <a class="marca" href="index.html">
                    <span class="simbolo">E</span>
                    <span>
                        Estante
                        <small>Biblioteca digital</small>
                    </span>
                </a>

                <site-nav></site-nav>
            </header>
        `;
  }
}

class SiteFooter extends HTMLElement {
  connectedCallback() {
    this.innerHTML = `
            <footer class="rodape">
                <p>ESTANTE · SISTEMA DE LIVROS</p>
                <p>Projeto desenvolvido com JavaScript e Supabase</p>
            </footer>
        `;
  }
}

customElements.define("site-nav", SiteNav);
customElements.define("site-header", SiteHeader);
customElements.define("site-footer", SiteFooter);
