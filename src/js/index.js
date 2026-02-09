document.addEventListener("DOMContentLoaded", () => {
  console.log("Documento carregado");

  const formulario = document.querySelector(".form-group");
  const descricaoInput = document.getElementById("description");
  const htmlCodeEl = document.getElementById("html-code");
  const cssCodeEl = document.getElementById("css-code");
  const previewSection = document.getElementById("preview-section");
  const botaoEnviar = document.getElementById("generate-btn");

  function mostrarCarregamento(ativo) {
    botaoEnviar.textContent = ativo
      ? "Carregando Background..."
      : "Gerar Background Mágico";
    botaoEnviar.disabled = ativo;
  }

  function extrairJSON(texto) {
    const match = texto.match(/\{[\s\S]*\}/);
    if (!match) return null;

    try {
      return JSON.parse(match[0]);
    } catch {
      return null;
    }
  }

  function aplicarCSS(css) {
    let estilo = document.getElementById("estilo-dinamico");
    if (estilo) estilo.remove();

    estilo = document.createElement("style");
    estilo.id = "estilo-dinamico";
    estilo.textContent = css;

    document.head.appendChild(estilo);
  }

  formulario.addEventListener("submit", async (e) => {
    e.preventDefault();

    const descricao = descricaoInput.value.trim();
    if (!descricao) return;

    mostrarCarregamento(true);

    try {
      const resposta = await fetch(
        "https://rafaelmendes123.app.n8n.cloud/webhook/fundo-magico",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ descricao }),
        }
      );

      const texto = await resposta.text();
      console.log("Resposta bruta:", texto);

      const dados = extrairJSON(texto);

      if (!dados) {
        htmlCodeEl.textContent = "Resposta inválida da IA.";
        cssCodeEl.textContent = "";
        return;
      }

      htmlCodeEl.textContent = dados.html || "";
      cssCodeEl.textContent = dados.css || "";

      // FUNDO ANIMADO
      if (previewSection) {
        previewSection.innerHTML = dados.html || "";
      }

      if (dados.css) {
        aplicarCSS(dados.css);
      }

    } catch (erro) {
      console.error("Erro na requisição:", erro);
      htmlCodeEl.textContent = "Erro ao gerar HTML.";
      cssCodeEl.textContent = "Erro ao gerar CSS.";
    } finally {
      mostrarCarregamento(false);
    }
  });
});
