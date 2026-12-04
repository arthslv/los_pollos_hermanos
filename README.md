 # Los Pollos Hermanos — E-commerce & Delivery Temático

Aplicação web front-end inspirada no universo de **Los Pollos Hermanos**, desenvolvida como um e-commerce/delivery temático de frango frito, sanduíches, acompanhamentos e bebidas, com foco em **UI/UX**, **acessibilidade (WCAG 2.1 AA/AAA)**, **navegação por seções** e **JavaScript puro**.

- **Site online (GitHub Pages):** https://arthslv.github.io/los_pollos_hermanos/
- **Disciplina:** Desenvolvimento de Interfaces (2/2026) — CEUB

---

## Arquitetura (Front-end sem Banco de Dados)

O projeto funciona inteiramente no lado do cliente (`HTML5`, `CSS3` e `JavaScript` puro), **sem banco de dados nem servidor back-end**:
- O catálogo com **14 produtos** está armazenado na constante `MENU_ITEMS` no `script.js`.
- Os dados do carrinho (`pollos_cart`) e da sessão do usuário (`pollos_user`) são persistidos no **`localStorage`** do navegador.
- O login, o cadastro, a recuperação de senha e o envio do formulário de contato são simulados na interface com feedback visual imediato (toasts e mensagens de status).

---

## Funcionalidades Implementadas

1. **Navegação por Seções / Abas (`index.html` + `script.js`)**
   - Alternância sem recarregar a página entre **Início**, **Cardápio Completo**, **Nossa Receita** e **Contato**, com menu principal no desktop e barra rápida no mobile.
2. **Home Page e Carrossel de Destaques**
   - Carrossel com 3 slides promocionais, setas de navegação (`anterior` / `próximo`), indicadores, troca automática e botões de compra rápida, além da vitrine com os 4 itens mais pedidos.
3. **Cardápio com Busca em Tempo Real e Filtros por Categoria**
   - Catálogo com **14 itens** divididos em *Baldes & Frangos*, *Sanduíches & Burgers*, *Batatas & Acompanhamentos* e *Refris Típicos & Sobremesas*.
   - Pesquisa instantânea por nome ou descrição combinada com filtro por categoria.
4. **Carrinho de Compras com Persistência (`localStorage`)**
   - Painel lateral (`#cart-drawer`) com adição de itens, alteração de quantidade (`+` / `-`), remoção automática ao chegar a zero, cálculo de subtotal + taxa de entrega (`R$ 6,90`), validação de conta para finalizar pedido e atualização do contador no topo.
5. **Sistema de Conta e Pop-ups (Modal & Toasts)**
   - Modal (`#auth-modal`) com alternância entre **Entrar**, **Criar Conta** e **Esqueceu a senha?**, atualização do nome no cabeçalho e notificações flutuantes (`showToast`) para ações do usuário.
6. **Barra de Acessibilidade (WCAG AA/AAA)**
   - Alternância de **Modo Claro / Modo Escuro** (`data-theme`), ajuste de tamanho da fonte (`A-`, `A`, `A+` via `--base-font-size`), **Alto Contraste** (`data-contrast="high"`), *skip link* (`#main-content`), foco visível no teclado (`:focus-visible`) e atributos ARIA.
7. **Nossa Receita, Contato e Rodapé**
   - Banner sobre a marinada de 24 horas e 4 cartões explicativos de qualidade; seção de contato com endereços, telefone, horário e formulário com confirmação na tela; e rodapé em 3 colunas com atalhos e créditos.

---

## Estrutura de Arquivos

```text
├── index.html   # Estrutura semântica, seções, modais, carrinho, formulário e barra de acessibilidade
├── style.css    # Variáveis CSS (:root), modo escuro, alto contraste, Grid/Flex e responsividade
├── script.js    # Catálogo, busca/filtros, navegação, carrinho, autenticação, carrossel e acessibilidade
└── README.md    # Documentação do projeto
