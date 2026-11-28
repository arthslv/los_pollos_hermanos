/* =========================================================
   LOS POLLOS HERMANOS - NAVEGAÇÃO POR SECTIONS, CATÁLOGO 14 ITENS,
   CARRINHO, AUTENTICAÇÃO & ACESSIBILIDADE WCAG
   ========================================================= */

const MENU_ITEMS = [
  // BALDES & FRANGOS
  {
    id: 1,
    name: "Balde Clássico 8 Pedaços",
    category: "baldes",
    featured: true,
    tag: "Mais Pedido",
    price: 49.90,
    desc: "8 pedaços selecionados de frango frito crocante na receita secreta da família + 2 molhos.",
    img: "https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?auto=format&fit=crop&w=700&q=80"
  },
  {
    id: 2,
    name: "Combo Família Albuquerque (12 Pedaços)",
    category: "baldes",
    featured: false,
    tag: "Para Compartilhar",
    price: 84.90,
    desc: "12 pedaços crocantes, 2 porções grandes de batata frita temperada e 1 Root Beer 2L.",
    img: "https://images.unsplash.com/photo-1513185158878-8d8c2a2a3da3?auto=format&fit=crop&w=700&q=80"
  },
  {
    id: 3,
    name: "Chicken Tenders Crocantes (10 un.)",
    category: "baldes",
    featured: false,
    tag: "Sem Osso",
    price: 36.90,
    desc: "Tiras de peito de frango 100% macias e crocantes acompanhadas de molho Honey Mustard.",
    img: "https://images.unsplash.com/photo-1562967914-608f82629710?auto=format&fit=crop&w=700&q=80"
  },
  {
    id: 4,
    name: "Hot Wings Picantes do Novo México (12 un.)",
    category: "baldes",
    featured: false,
    tag: "Picante 🌶️",
    price: 39.90,
    desc: "Asinhas de frango empanadas com pimenta caiena, páprica defumada e molho Ranch gelado.",
    img: "https://images.unsplash.com/photo-1567620832903-9fc6debc209f?auto=format&fit=crop&w=700&q=80"
  },

  // SANDUÍCHES & BURGERS
  {
    id: 5,
    name: "Sanduíche Pollos Crispy & Cheddar",
    category: "sanduiches",
    featured: true,
    tag: "Especial da Casa",
    price: 32.90,
    desc: "Sobrecoxa empanada ultra crocante, queijo cheddar, alface americana, picles e molho chipotle no brioche.",
    img: "https://images.unsplash.com/photo-1606755962773-d324e0a13086?auto=format&fit=crop&w=700&q=80"
  },
  {
    id: 6,
    name: "Sanduíche Albuquerque Spicy Chicken",
    category: "sanduiches",
    featured: false,
    tag: "Novo Sanduíche",
    price: 34.90,
    desc: "Filé de peito de frango crocante glaceado no mel picante, coleslaw cremoso e picles artesanal.",
    img: "https://images.unsplash.com/photo-1521305916504-4a1121188589?auto=format&fit=crop&w=700&q=80"
  },
  {
    id: 7,
    name: "Double Gus Smash & Bacon",
    category: "sanduiches",
    featured: false,
    tag: "Duplo",
    price: 38.50,
    desc: "Dois hambúrgueres suculentos grelhados, bacon crocante, cebola caramelizada e cheddar cremoso.",
    img: "https://images.unsplash.com/photo-1553979459-d2229ba7433b?auto=format&fit=crop&w=700&q=80"
  },
  {
    id: 8,
    name: "Pollos Club Sandwich Triplo",
    category: "sanduiches",
    featured: false,
    tag: "Clássico",
    price: 35.90,
    desc: "Três fatias de pão tostado na manteiga, tiras de frango crocante, bacon, tomate, alface e maionese de ervas.",
    img: "https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=700&q=80"
  },

  // BATATAS FRITAS & ACOMPANHAMENTOS
  {
    id: 9,
    name: "Batatas Fritas Clássicas Crocantes",
    category: "batatas",
    featured: true,
    tag: "Clássica",
    price: 16.90,
    desc: "Porção generosa de batatas fritas douradas, sequinhas por fora e macias por dentro com sal temperado.",
    img: "https://images.unsplash.com/photo-1576107232684-1279f390859f?auto=format&fit=crop&w=700&q=80"
  },
  {
    id: 10,
    name: "Batatas Fritas com Cheddar & Bacon",
    category: "batatas",
    featured: false,
    tag: "Super Recheada",
    price: 24.90,
    desc: "Nossas batatas fritas crocantes cobertas com creme de cheddar quente e cubos de bacon defumado.",
    img: "https://images.unsplash.com/photo-1585109649139-366815a0d713?auto=format&fit=crop&w=700&q=80"
  },
  {
    id: 11,
    name: "Onion Rings Douradas (12 un.)",
    category: "batatas",
    featured: false,
    tag: "Acompanhamento",
    price: 19.90,
    desc: "Anéis de cebola empanados na farinha panko servidos com molho barbecue artesanal.",
    img: "https://images.unsplash.com/photo-1639024471283-03518883512d?auto=format&fit=crop&w=700&q=80"
  },

  // REFRIGERANTES TÍPICOS & SOBREMESAS
  {
    id: 12,
    name: "Root Beer Artesanal Gelada (500ml)",
    category: "bebidas",
    featured: true,
    tag: "Típico Americano",
    price: 14.90,
    desc: "Refrigerante tradicional do sudoeste americano com notas de baunilha, caramelo e especiarias suaves.",
    img: "https://images.unsplash.com/photo-1581006852262-e4307cf6283a?auto=format&fit=crop&w=700&q=80"
  },
  {
    id: 13,
    name: "Cherry Cola Clássica com Gelo (500ml)",
    category: "bebidas",
    featured: false,
    tag: "Refrescante",
    price: 13.90,
    desc: "Cola americana gelada infusionada com xarope natural de cereja doce e rodela de limão.",
    img: "https://images.unsplash.com/photo-1622483767028-3f66f32aef97?auto=format&fit=crop&w=700&q=80"
  },
  {
    id: 14,
    name: "Milkshake de Baunilha & Caramelo Salgado",
    category: "bebidas",
    featured: false,
    tag: "Sobremesa",
    price: 21.90,
    desc: "Sorvete cremoso de baunilha batido com calda artesanal de caramelo salgado e chantilly.",
    img: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&w=700&q=80"
  }
];

let cart = JSON.parse(localStorage.getItem("pollos_cart")) || [];
let currentUser = JSON.parse(localStorage.getItem("pollos_user")) || null;
let activeCategory = "todos";
let searchQuery = "";
let currentFontSize = 16;

const formatBRL = (value) => value.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

function showToast(message) {
  const container = document.getElementById("toast-container");
  const toast = document.createElement("div");
  toast.className = "toast";
  toast.textContent = message;
  container.appendChild(toast);
  setTimeout(() => toast.remove(), 3800);
}

// =========================================================
// NAVEGAÇÃO POR SECTIONS (MULTI-PAGE / MULTI-SECTION)
// =========================================================
function navigateToSection(sectionId) {
  document.querySelectorAll(".page-section").forEach((sec) => {
    const isTarget = sec.id === `section-${sectionId}`;
    sec.classList.toggle("active", isTarget);
    sec.hidden = !isTarget;
  });

  document.querySelectorAll(".nav-route").forEach((link) => {
    link.classList.toggle("active", link.dataset.section === sectionId);
  });

  window.scrollTo({ top: 0, behavior: "smooth" });
}

// =========================================================
// RENDERIZAÇÃO DE CARTÕES (HOME DESTAQUES + CARDÁPIO COMPLETO)
// =========================================================
function createProductCardHTML(item) {
  return `
    <article class="product-card">
      <div class="product-img-wrap">
        <span class="product-tag">${item.tag}</span>
        <img src="${item.img}" alt="${item.name}" loading="lazy" />
      </div>
      <div class="product-body">
        <h3 class="product-title">${item.name}</h3>
        <p class="product-desc">${item.desc}</p>
        <div class="product-footer">
          <span class="product-price">${formatBRL(item.price)}</span>
          <button type="button" class="btn btn-primary" onclick="addToCart(${item.id})">
            + Adicionar
          </button>
        </div>
      </div>
    </article>
  `;
}

function renderFeaturedHome() {
  const container = document.getElementById("home-featured-grid");
  if (!container) return;
  const featured = MENU_ITEMS.filter((item) => item.featured);
  container.innerHTML = featured.map(createProductCardHTML).join("");
}

function renderMenu() {
  const grid = document.getElementById("menu-grid");
  const filtered = MENU_ITEMS.filter((item) => {
    const matchCategory = activeCategory === "todos" || item.category === activeCategory;
    const matchSearch =
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.desc.toLowerCase().includes(searchQuery.toLowerCase());
    return matchCategory && matchSearch;
  });

  if (filtered.length === 0) {
    grid.innerHTML = `<p style="grid-column: 1/-1; text-align: center; padding: 32px;">Nenhum item encontrado para "${searchQuery}". Tente outro termo!</p>`;
    return;
  }

  grid.innerHTML = filtered.map(createProductCardHTML).join("");
}

// =========================================================
// CARRINHO DE COMPRAS
// =========================================================
function saveCart() {
  localStorage.setItem("pollos_cart", JSON.stringify(cart));
  updateCartUI();
}

function addToCart(id) {
  const product = MENU_ITEMS.find((p) => p.id === id);
  if (!product) return;

  const existing = cart.find((c) => c.id === id);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ ...product, qty: 1 });
  }
  saveCart();
  showToast(`🐔 "${product.name}" adicionado ao carrinho!`);
}

function changeQty(id, delta) {
  const idx = cart.findIndex((c) => c.id === id);
  if (idx === -1) return;

  cart[idx].qty += delta;
  if (cart[idx].qty <= 0) {
    cart.splice(idx, 1);
  }
  saveCart();
}

function updateCartUI() {
  const badge = document.getElementById("cart-badge");
  const container = document.getElementById("cart-items");
  const totalEl = document.getElementById("cart-total");

  const totalItems = cart.reduce((acc, item) => acc + item.qty, 0);
  badge.textContent = totalItems;

  if (cart.length === 0) {
    container.innerHTML = `<p style="text-align:center; color: var(--text-muted); margin-top: 40px;">Seu carrinho está vazio. Escolha um frango crocante, sanduíche ou batata frita no cardápio!</p>`;
    totalEl.textContent = formatBRL(0);
    return;
  }

  let subtotal = 0;
  container.innerHTML = cart
    .map((item) => {
      subtotal += item.price * item.qty;
      return `
        <div class="cart-item">
          <img src="${item.img}" alt="${item.name}" />
          <div class="cart-item-info">
            <div class="cart-item-title">${item.name}</div>
            <div class="cart-item-price">${formatBRL(item.price * item.qty)}</div>
          </div>
          <div class="cart-qty">
            <button type="button" class="qty-btn" aria-label="Diminuir quantidade" onclick="changeQty(${item.id}, -1)">-</button>
            <span>${item.qty}</span>
            <button type="button" class="qty-btn" aria-label="Aumentar quantidade" onclick="changeQty(${item.id}, 1)">+</button>
          </div>
        </div>
      `;
    })
    .join("");

  const delivery = 6.90;
  totalEl.textContent = formatBRL(subtotal + delivery);
}

// =========================================================
// CARROSSEL HERO
// =========================================================
let slideIndex = 0;
const slides = document.querySelectorAll(".carousel-slide");
const indicators = document.querySelectorAll(".indicator");

function showSlide(index) {
  slideIndex = (index + slides.length) % slides.length;
  slides.forEach((s, i) => {
    const active = i === slideIndex;
    s.classList.toggle("active", active);
    s.setAttribute("aria-hidden", !active);
  });
  indicators.forEach((ind, i) => {
    const active = i === slideIndex;
    ind.classList.toggle("active", active);
    ind.setAttribute("aria-selected", active);
  });
}

// =========================================================
// AUTENTICAÇÃO (LOGIN, CRIAR CONTA, ESQUECEU SENHA)
// =========================================================
function updateAuthUI() {
  const label = document.getElementById("auth-user-label");
  if (currentUser) {
    label.textContent = `Olá, ${currentUser.name.split(" ")[0]} (Sair)`;
  } else {
    label.textContent = "Entrar na Conta";
  }
}

function switchAuthView(view) {
  const loginForm = document.getElementById("login-form");
  const regForm = document.getElementById("register-form");
  const forgotForm = document.getElementById("forgot-form");
  const tabs = document.getElementById("auth-mode-tabs");

  loginForm.hidden = view !== "login";
  regForm.hidden = view !== "register";
  forgotForm.hidden = view !== "forgot";
  tabs.style.display = view === "forgot" ? "none" : "grid";

  document.querySelectorAll(".auth-tab").forEach((t) => {
    t.classList.toggle("active", t.dataset.authView === view);
  });
}

// =========================================================
// ACESSIBILIDADE (MODO CLARO/ESCURO, FONTE, ALTO CONTRASTE)
// =========================================================
function initAccessibility() {
  const htmlEl = document.documentElement;
  const themeBtn = document.getElementById("btn-theme-toggle");
  const themeIcon = document.getElementById("theme-icon");
  const themeText = document.getElementById("theme-text");
  const contrastBtn = document.getElementById("btn-high-contrast");

  themeBtn.addEventListener("click", () => {
    const isDark = htmlEl.getAttribute("data-theme") === "dark";
    const nextTheme = isDark ? "light" : "dark";
    htmlEl.setAttribute("data-theme", nextTheme);
    themeBtn.setAttribute("aria-pressed", !isDark);
    themeIcon.textContent = isDark ? "🌙" : "☀️";
    themeText.textContent = isDark ? "Modo Escuro" : "Modo Claro";
    showToast(`Tema alterado para ${isDark ? "Modo Claro" : "Modo Escuro"}.`);
  });

  contrastBtn.addEventListener("click", () => {
    const isHigh = htmlEl.getAttribute("data-contrast") === "high";
    if (isHigh) {
      htmlEl.removeAttribute("data-contrast");
      contrastBtn.setAttribute("aria-pressed", "false");
      showToast("Alto contraste desativado.");
    } else {
      htmlEl.setAttribute("data-contrast", "high");
      contrastBtn.setAttribute("aria-pressed", "true");
      showToast("Modo Alto Contraste WCAG AAA ativado.");
    }
  });

  document.getElementById("btn-font-increase").addEventListener("click", () => {
    if (currentFontSize < 21) {
      currentFontSize += 1;
      htmlEl.style.setProperty("--base-font-size", `${currentFontSize}px`);
    }
  });

  document.getElementById("btn-font-decrease").addEventListener("click", () => {
    if (currentFontSize > 13) {
      currentFontSize -= 1;
      htmlEl.style.setProperty("--base-font-size", `${currentFontSize}px`);
    }
  });

  document.getElementById("btn-font-reset").addEventListener("click", () => {
    currentFontSize = 16;
    htmlEl.style.setProperty("--base-font-size", "16px");
  });
}

// =========================================================
// INICIALIZAÇÃO
// =========================================================
document.addEventListener("DOMContentLoaded", () => {
  renderFeaturedHome();
  renderMenu();
  updateCartUI();
  updateAuthUI();
  initAccessibility();

  // Eventos de navegação entre sections
  document.querySelectorAll(".nav-route").forEach((el) => {
    el.addEventListener("click", (e) => {
      e.preventDefault();
      const target = el.dataset.section;
      if (target) navigateToSection(target);
    });
  });

  // Pesquisa e abas do cardápio
  document.getElementById("menu-search").addEventListener("input", (e) => {
    searchQuery = e.target.value;
    renderMenu();
  });

  document.querySelectorAll(".tab-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".tab-btn").forEach((b) => {
        b.classList.remove("active");
        b.setAttribute("aria-selected", "false");
      });
      btn.classList.add("active");
      btn.setAttribute("aria-selected", "true");
      activeCategory = btn.dataset.category;
      renderMenu();
    });
  });

  // Botões rápidos do carrossel
  document.querySelectorAll(".quick-add-hero").forEach((btn) => {
    btn.addEventListener("click", () => addToCart(Number(btn.dataset.id)));
  });

  // Carrossel controles
  document.getElementById("carousel-prev").addEventListener("click", () => showSlide(slideIndex - 1));
  document.getElementById("carousel-next").addEventListener("click", () => showSlide(slideIndex + 1));
  indicators.forEach((ind) => {
    ind.addEventListener("click", () => showSlide(Number(ind.dataset.slide)));
  });
  setInterval(() => showSlide(slideIndex + 1), 6500);

  // Modal Auth
  const authModal = document.getElementById("auth-modal");
  document.getElementById("btn-open-auth").addEventListener("click", () => {
    if (currentUser) {
      currentUser = null;
      localStorage.removeItem("pollos_user");
      updateAuthUI();
      showToast("Você saiu da sua conta. Até logo!");
    } else {
      switchAuthView("login");
      authModal.hidden = false;
    }
  });

  document.getElementById("btn-close-auth").addEventListener("click", () => {
    authModal.hidden = true;
  });

  document.querySelectorAll(".auth-tab").forEach((tab) => {
    tab.addEventListener("click", () => switchAuthView(tab.dataset.authView));
  });

  document.getElementById("btn-show-forgot").addEventListener("click", () => switchAuthView("forgot"));
  document.getElementById("btn-back-login").addEventListener("click", () => switchAuthView("login"));

  document.getElementById("login-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const email = document.getElementById("login-email").value.trim();
    const name = email.split("@")[0];
    currentUser = { name: name.charAt(0).toUpperCase() + name.slice(1), email };
    localStorage.setItem("pollos_user", JSON.stringify(currentUser));
    updateAuthUI();
    authModal.hidden = true;
    showToast(`🎉 Bem-vindo de volta, ${currentUser.name}! Cupom POLLOS15 desbloqueado.`);
  });

  document.getElementById("register-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("reg-name").value.trim();
    const email = document.getElementById("reg-email").value.trim();
    currentUser = { name, email };
    localStorage.setItem("pollos_user", JSON.stringify(currentUser));
    updateAuthUI();
    authModal.hidden = true;
    showToast(`🐔 Conta criada com sucesso! Bem-vindo à família, ${name}!`);
  });

  document.getElementById("forgot-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const email = document.getElementById("forgot-email").value.trim();
    authModal.hidden = true;
    showToast(`✉️ Link de redefinição enviado para ${email}! Verifique sua caixa de entrada.`);
  });

  // Drawer Carrinho
  const cartDrawer = document.getElementById("cart-drawer");
  document.getElementById("btn-open-cart").addEventListener("click", () => {
    cartDrawer.hidden = false;
  });
  document.getElementById("btn-close-cart").addEventListener("click", () => {
    cartDrawer.hidden = true;
  });

  document.getElementById("btn-checkout").addEventListener("click", () => {
    if (cart.length === 0) {
      showToast("Adicione itens ao carrinho antes de finalizar!");
      return;
    }
    if (!currentUser) {
      cartDrawer.hidden = true;
      switchAuthView("login");
      authModal.hidden = false;
      showToast("Faça login ou crie sua conta para concluir o pedido!");
      return;
    }
    cart = [];
    saveCart();
    cartDrawer.hidden = true;
    showToast(`🔥 Pedido confirmado, ${currentUser.name}! Seu frango crocante já está na fritadeira!`);
  });

  // Formulário de Contato
  document.getElementById("contact-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("contact-name").value.trim();
    const feedback = document.getElementById("contact-feedback");
    feedback.style.color = "var(--color-primary)";
    feedback.textContent = `Obrigado, ${name}! Sua mensagem foi enviada à gerência do Los Pollos Hermanos.`;
    e.target.reset();
    showToast("Mensagem enviada com sucesso!");
  });
});
