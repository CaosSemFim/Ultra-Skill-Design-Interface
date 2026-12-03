// Cole a expressão no console ou passe o arquivo como string a page.evaluate.
// Execute em cada estado relevante, com a página no início da rolagem horizontal.
// Triagem do DOM do documento atual. Iframes e shadow roots exigem inspeção própria.
// A caixa visual, o nome estimado e o recorte são indícios. Confira o alvo efetivo,
// a árvore de acessibilidade, o teclado e a intenção do layout no navegador.
(() => {
  const root = document.documentElement;
  const viewport = root.clientWidth || window.innerWidth;
  const pageWidth = (document.scrollingElement || root).scrollWidth;
  const language = root.getAttribute("lang")?.trim() || "";
  const findings = [];
  const counts = {};
  const limitPerType = 30;

  function selector(element) {
    const path = [];
    for (let node = element; node; node = node.parentElement) {
      if (node.id) {
        const id = "#" + CSS.escape(node.id);
        if (document.querySelectorAll(id).length === 1) {
          path.unshift(id);
          break;
        }
      }
      let index = 1;
      for (let sibling = node.previousElementSibling; sibling; sibling = sibling.previousElementSibling) {
        if (sibling.localName === node.localName) index++;
      }
      path.unshift(CSS.escape(node.localName) + ":nth-of-type(" + index + ")");
    }
    return path.join(" > ");
  }

  function record(type, element, reason) {
    counts[type] = (counts[type] || 0) + 1;
    if (counts[type] <= limitPerType) {
      findings.push({ tipo: type, seletor: selector(element), motivo: reason });
    }
  }

  function rendered(element, rect) {
    if (rect.width <= 0 || rect.height <= 0) return false;
    if (element.checkVisibility) {
      return element.checkVisibility({ opacityProperty: true, visibilityProperty: true });
    }
    return getComputedStyle(element).visibility === "visible";
  }

  // Atalhos para fontes comuns de nome, sem implementar o algoritmo AccName completo.
  function contentName(node) {
    if (node.nodeType === Node.TEXT_NODE) return node.textContent.trim();
    if (node.nodeType !== Node.ELEMENT_NODE || node.matches("script,style,[aria-hidden=true]")) return "";
    const style = getComputedStyle(node);
    if (style.display === "none" || style.visibility === "hidden") return "";
    if (node.localName === "svg") {
      const title = node.querySelector(":scope > title")?.textContent.trim();
      if (title) return title;
    }
    return node.getAttribute("aria-label")?.trim() || node.getAttribute("alt")?.trim()
      || [...node.childNodes].map(contentName).join(" ").trim();
  }

  function associatedName(element) {
    const ids = (element.getAttribute("aria-labelledby") || "").trim().split(/\s+/);
    for (const id of ids) {
      const label = id && document.getElementById(id);
      if (!label) continue;
      if (contentName(label)) return true;
      // Um rótulo referenciado diretamente pode estar oculto.
      const hidden = !label.getClientRects().length || getComputedStyle(label).visibility === "hidden"
        || label.closest("[aria-hidden=true]");
      if (hidden && (label.getAttribute("aria-label")?.trim() || label.textContent.trim())) return true;
    }
    return Boolean(element.getAttribute("aria-label")?.trim()
      || [...(element.labels || [])].some(label => contentName(label)));
  }

  function buttonName(element) {
    if (associatedName(element) || element.getAttribute("title")?.trim()) return true;
    if (element.localName !== "input") return Boolean(contentName(element));
    if (element.type === "image") return Boolean(element.alt.trim());
    if (["button", "submit", "reset"].includes(element.type) && element.getAttribute("value")?.trim()) return true;
    return ["submit", "reset"].includes(element.type) && !element.hasAttribute("value");
  }

  function outsideViewport(rect) {
    return rect.left < -1 || rect.right > viewport + 1;
  }

  function hasClippingAncestor(element) {
    for (let parent = element.parentElement; parent && parent !== document.body && parent !== root;
      parent = parent.parentElement) {
      if (getComputedStyle(parent).overflowX !== "visible") return true;
    }
    return false;
  }

  const actions = 'a[href],button,input:is([type=button],[type=submit],[type=reset],[type=image]),[role=button],[role=link]';
  const fields = 'input:not([type=hidden],[type=button],[type=submit],[type=reset],[type=image]),select,textarea,[role=textbox],[role=combobox]';
  const targets = actions + "," + fields + ',summary,[role=tab],[role=switch],[role=checkbox],[role=radio]';
  if (!language) record("idioma", root, "O atributo lang está ausente ou vazio.");
  if (pageWidth > viewport + 1) {
    record("largura-documento", root, "Conteúdo de " + pageWidth + " px para largura de " + viewport + " px.");
  }
  for (const element of document.querySelectorAll("body,body *")) {
    const rect = element.getBoundingClientRect();
    if (!rendered(element, rect)) continue;
    if (outsideViewport(rect) && !hasClippingAncestor(element)) {
      const parent = element.parentElement;
      if (!parent || parent === root || !outsideViewport(parent.getBoundingClientRect())) {
        record("fora-da-largura", element, "Caixa ultrapassa a borda horizontal. Inspecione o conteúdo visível.");
      }
    }
    if (element.clientWidth && element.scrollWidth > element.clientWidth + 1
        && !element.matches("input,textarea,select")
        && ["hidden", "clip"].includes(getComputedStyle(element).overflowX)) {
      record("recorte", element, "Conteúdo excede a caixa com overflow horizontal oculto. Verifique o que ficou cortado.");
    }
    if (element.closest('[inert],[aria-hidden=true]')) continue;
    if (element.matches('img:not([alt]):not([role=none],[role=presentation])')) {
      record("alternativa-imagem", element, "Imagem sem atributo alt. Confira sua função e outras fontes de nome.");
    }
    if (element.matches(actions) && !buttonName(element)) {
      record("nome-acao", element, "Nome do botão ou link não identificado nas fontes comuns.");
    }
    if (element.matches(fields) && !associatedName(element)) {
      record("rotulo-campo", element, "Rótulo associado não identificado. Confira o texto visível e o nome acessível.");
    }
    if (element.matches(targets) && !element.matches(":disabled,[aria-disabled=true]")
        && (rect.width < 24 || rect.height < 24)) {
      record("alvo-pequeno", element, "Caixa de " + rect.width.toFixed(1) + " × " + rect.height.toFixed(1)
        + " px CSS. Confira área acionável, espaçamento e exceções de 2.5.8.");
    }
  }
  return { idioma: language, larguraViewport: viewport, larguraDocumento: pageWidth,
    contagens: counts, limitePorTipo: limitPerType, achados: findings };
})()
