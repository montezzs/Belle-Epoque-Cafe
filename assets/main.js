/* Belle Époque Café — comportamento partilhado */
(function () {
  const FOTOS = {
    board: "photo-1597528662465-55ece5734101", terrace: "photo-1671485429799-249e8acb2ee6",
    interior: "photo-1485686531765-ba63b07845a7", lights: "photo-1616091216791-a5360b5fc78a",
    cappuccino: "photo-1565252556328-92ee4a9a0983", croissants: "photo-1555507036-ab1f4038808a",
    tray: "photo-1530610476181-d83430b64dcd", tarts: "photo-1583338917451-face2751d8d5",
    pastries: "photo-1534432182912-63863115e106", macarons: "photo-1558326567-98ae2405596b",
    macarons2: "photo-1569864358642-9d1684040f43", flour: "photo-1635341814289-55cf1490024c",
    chef: "photo-1731576089270-9e806089a40f", pour: "photo-1759259639356-7c6e74eed1ec",
    brunch: "photo-1621523132966-19f711d565d1", friends: "photo-1773504356091-222ee58cfd23",
    tier: "photo-1764380746142-b35392fe7428", straw: "photo-1559553156-2e97137af16f",
    pastel: "photo-1761296152332-88ada22be48a", espresso: "photo-1530174883092-c2a7aa3f1cfe"
  };
  /* foto local (assets/img/NOME.jpg); se não existir, usa a do Unsplash */
  const remota = k => `https://images.unsplash.com/${FOTOS[k]}?w=1400&q=80&auto=format&fit=crop`;
  const foto = k => `assets/img/${k}.jpg`;
  document.addEventListener("error", e => {
    const img = e.target;
    if (img.tagName === "IMG" && !img.dataset.tentou) {
      const k = (img.getAttribute("src") || "").match(/assets\/img\/(\w+)\.jpg/);
      if (k && FOTOS[k[1]]) { img.dataset.tentou = 1; img.src = remota(k[1]); }
    }
  }, true);

  const VITRINE = [["i_croissant", 2.2, "croissants"], ["i_pain", 2.6, "board"], ["i_paris", 5.2, "pastries"],
    ["i_lemon", 4.5, "tarts"], ["i_macarons", 9, "macarons2"], ["i_fruit", 4.8, "straw"]];

  const CARTA = [
    ["vien", "croissants", [["i_croissant", 2.2, 1], ["i_pain", 2.6, 1], ["i_amande", 3.2, 1], ["i_raisin", 2.8, 1], ["i_brioche", 2.4, 1]]],
    ["pat", "tarts", [["i_lemon", 4.5, 1], ["i_paris", 5.2, 1], ["i_eclair", 3.9, 1], ["i_fruit", 4.8, 1], ["i_mille", 5, 1], ["i_macarons", 9, 1]]],
    ["brunch", "brunch", [["i_croque", 7.5], ["i_madame", 8.5], ["i_quiche", 8, 1], ["i_tartine", 9.5], ["i_granola", 6.5, 1]]],
    ["cafe", "pour", [["i_espresso", 1.2], ["i_cappuccino", 2.8], ["i_aulait", 3], ["i_v60", 3.8], ["i_choc", 3.5]]],
    ["bebidas", "cappuccino", [["i_tea", 2.5], ["i_limonada", 3.5], ["i_sumo", 3.8], ["i_infusao", 2.5]]]
  ];

  const pagina = document.body.dataset.pagina;
  let lang;
  const t = k => (I18N[lang] && I18N[lang][k] !== undefined) ? I18N[lang][k] : (I18N.pt[k] !== undefined ? I18N.pt[k] : k);
  const tem = k => (I18N[lang] && I18N[lang][k] !== undefined) || I18N.pt[k] !== undefined;
  const euro = v => new Intl.NumberFormat(I18N[lang]._html, { style: "currency", currency: "EUR" }).format(v);

  /* topo e rodapé, iguais em todas as páginas */
  const LIGACOES = [["index.html", "nav_home", "inicio"], ["carta.html", "nav_menu", "carta"], ["casa.html", "nav_house", "casa"], ["visitar.html", "nav_visit", "visitar"]];
  document.getElementById("topo").innerHTML = `
    <div class="wrap">
      <a class="marca" href="index.html">Belle <i>Époque</i></a>
      <button class="abrir-menu" type="button" aria-expanded="false" aria-controls="menu" data-i18n="nav_open"></button>
      <ul class="menu" id="menu">
        ${LIGACOES.map(([h, k, p]) => `<li><a href="${h}" data-i18n="${k}" ${p === pagina ? 'aria-current="page"' : ""}></a></li>`).join("")}
        <li><a class="btn peq" href="visitar.html#reservar" data-i18n="nav_book"></a></li>
        <li><select class="idioma" id="idioma" aria-label="Idioma / Language">
          <option value="pt">PT</option><option value="br">PT-BR</option><option value="en">EN</option><option value="es">ES</option>
          <option value="fr">FR</option><option value="it">IT</option><option value="zh">中文</option></select></li>
      </ul>
    </div>`;
  document.getElementById("rodape").innerHTML = `
    <div class="wrap">
      <div><a class="marca" href="index.html">Belle <i>Époque</i></a><p style="margin-top:.8rem" data-i18n="foot_tag"></p></div>
      <div><h4 data-i18n="vi_hours"></h4><ul><li><span data-i18n="d_week"></span>: 8:00–19:00</li><li><span data-i18n="d_sat"></span>: 9:00–20:00</li><li><span data-i18n="d_sun"></span>: 9:00–14:00</li></ul></div>
      <div><h4 data-i18n="vi_where"></h4><address style="font-style:normal">Rua das Flores, 000<br>4050-000 Porto<br>+351 000 000 000</address></div>
      <div><h4 data-i18n="foot_follow"></h4><ul><li><a href="#">Instagram</a></li><li><a href="#">Facebook</a></li><li><a href="#">TripAdvisor</a></li></ul></div>
      <p class="aviso"><strong data-i18n="demo_s"></strong> <span data-i18n="demo_p"></span></p>
      <p class="creditos" data-i18n="credits"></p>
    </div>`;

  /* fotos marcadas com data-foto */
  document.querySelectorAll("img[data-foto]").forEach(img => {
    img.src = foto(img.dataset.foto, img.dataset.w);
    img.alt = "";
    if (!img.closest(".arco")) img.loading = "lazy";
  });

  function desenharVitrine() {
    const pista = document.getElementById("pista");
    if (!pista) return;
    pista.innerHTML = VITRINE.map(([k, p, f]) => `
      <article class="doce">
        <div class="img"><img src="${foto(f, 640)}" alt="" loading="lazy"></div>
        <h3>${t(k)} <span>${euro(p)}</span></h3>
        <p>${t(k + "_d")}</p>
      </article>`).join("");
  }

  function desenharCarta() {
    const alvo = document.getElementById("carta-conteudo");
    if (!alvo) return;
    document.getElementById("separadores").innerHTML = CARTA.map(([c]) => `<li><a href="#${c}" data-cat="${c}">${t("cat_" + c)}</a></li>`).join("");
    alvo.innerHTML = CARTA.map(([c, f, itens]) => `
      <section class="categoria" id="${c}">
        <div class="wrap">
          <div class="foto"><img src="${foto(f, 900)}" alt="" loading="lazy"></div>
          <div>
            <h2>${t("cat_" + c)}</h2>
            <p class="lead">${t("cat_" + c + "_p")}</p>
            <ul class="itens">${itens.map(([k, p, v]) => `
              <li><div class="linha"><span class="nome">${t(k)}${v ? `<span class="etiqueta">${t("tag_v")}</span>` : ""}</span><span class="pontos"></span><span class="preco">${euro(p)}</span></div>
              ${tem(k + "_d") ? `<p class="desc">${t(k + "_d")}</p>` : ""}</li>`).join("")}
            </ul>
          </div>
        </div>
      </section>`).join("");
    // separador ativo conforme a secção visível
    const links = document.querySelectorAll("#separadores a");
    const obs = new IntersectionObserver(es => es.forEach(e => {
      if (e.isIntersecting) links.forEach(a => a.classList.toggle("ativo", a.dataset.cat === e.target.id));
    }), { rootMargin: "-45% 0px -50% 0px" });
    document.querySelectorAll(".categoria").forEach(s => obs.observe(s));
  }

  function aplicar(l) {
    lang = I18N[l] ? l : "pt";
    document.documentElement.lang = I18N[lang]._html;
    document.querySelectorAll("[data-i18n]").forEach(el => el.textContent = t(el.dataset.i18n));
    document.querySelectorAll("[data-i18n-html]").forEach(el => el.innerHTML = t(el.dataset.i18nHtml));
    document.title = "Belle Époque Café — " + t("title_" + pagina);
    document.getElementById("idioma").value = lang;
    desenharVitrine();
    desenharCarta();
    try { localStorage.setItem("be-lang", lang); } catch (e) {}
  }

  let guardado = null;
  try { guardado = localStorage.getItem("be-lang"); } catch (e) {}
  aplicar(guardado || detetarIdioma());
  document.getElementById("idioma").addEventListener("change", e => aplicar(e.target.value));

  /* menu no telemóvel */
  const botaoMenu = document.querySelector(".abrir-menu"), menu = document.getElementById("menu");
  botaoMenu.addEventListener("click", () => {
    const aberto = menu.classList.toggle("aberto");
    botaoMenu.setAttribute("aria-expanded", aberto);
  });

  /* setas da vitrine */
  document.querySelectorAll("[data-mover]").forEach(b => b.addEventListener("click", () => {
    const pista = document.getElementById("pista");
    pista.scrollBy({ left: (+b.dataset.mover) * (pista.querySelector(".doce").offsetWidth + 24), behavior: "smooth" });
  }));

  /* revelar ao descer */
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add("vis"); io.unobserve(e.target); }
  }), { threshold: .12 });
  document.querySelectorAll(".rv").forEach(el => io.observe(el));

  /* paralaxe suave na foto do arco */
  const arco = document.querySelector(".arco img");
  if (arco && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
    addEventListener("scroll", () => {
      arco.style.transform = `translateY(${Math.min(scrollY, 700) * -0.08}px)`;
    }, { passive: true });
  }

  /* formulários de demonstração */
  document.querySelectorAll("form[data-ok]").forEach(f => f.addEventListener("submit", e => {
    e.preventDefault();
    f.querySelector(".confirmacao").textContent = t(f.dataset.ok);
    f.reset();
  }));
})();
