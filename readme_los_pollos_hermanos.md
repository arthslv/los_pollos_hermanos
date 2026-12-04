# Los Pollos Hermanos — E-commerce, Delivery & Acessibilidade WCAG

Aplicação web front-end temática do **Los Pollos Hermanos**, desenvolvida para a disciplina de **Desenvolvimento de Interfaces (CEUB)** com foco em experiência do usuário (UI/UX), navegação por seções, acessibilidade digital (**WCAG 2.1 AA/AAA**), persistência local no navegador e interatividade em JavaScript puro.

- **Aplicação online (GitHub Pages):** https://arthslv.github.io/los_pollos_hermanos/

---

## Visão Geral e Arquitetura Sem Banco de Dados

O projeto foi construído exclusivamente no lado do cliente (**front-end estático**), utilizando **HTML5 semântico**, **CSS3** (com variáveis personalizadas, Grid, Flexbox, animações e *media queries*) e **JavaScript puro (ES6+)**, sem servidor back-end ou banco de dados externo:

- **Catálogo em memória (`MENU_ITEMS`):** lista estruturada com **14 produtos** divididos em 4 categorias (*Baldes & Frangos*, *Sanduíches & Burgers*, *Batatas & Acompanhamentos* e *Refris Típicos & Sobremesas*), com 4 itens destacados na Home Page.
- **Persistência no navegador (`localStorage`):** o carrinho de compras (`pollos_cart`) e a sessão simulada do usuário (`pollos_user`) ficam salvos localmente no navegador, mantendo o estado mesmo após recarregar a página.
- **Simulação de fluxos no front-end:** autenticação (login, cadastro e recuperação de senha), finalização de pedido e envio do formulário de contato operam com validação e feedback imediato na interface, sem requisições a APIs ou bancos de dados reais.

---

## Funcionalidades e Seções do Site

### 1. Barra de Acessibilidade e Conformidade WCAG 2.1 AA/AAA
- **Skip Link (`#main-content`):** permite pular diretamente para o conteúdo principal ao navegar com o teclado (`Tab`).
- **Modo Claro / Modo Escuro:** alterna o atributo `data-theme` (`light` / `dark`) no `<html>`, atualizando cores de fundo, superfícies, textos e bordas.
- **Alto Contraste (`data-contrast="high"`):** aplica esquema de altíssimo contraste (WCAG AAA) para facilitar a leitura.
- **Controle de Fonte (`A-`, `A`, `A+`):** ajusta dinamicamente `--base-font-size` entre `13px` e `21px` (padrão `16px`).
- **Navegação por Teclado e Semântica:** uso de atributos ARIA (`aria-label`, `aria-live`, `aria-pressed`, `aria-hidden`, `aria-selected`, `role`), `sr-only` e `:focus-visible`.

### 2. Navegação por Seções / Abas
- Alternância instantânea entre **Início**, **Cardápio Completo**, **Nossa Receita** e **Contato** via `navigateToSection()`, sem recarregar a página, com menu principal no desktop e barra rápida no mobile.

### 3. Home Page e Carrossel
- **Carrossel Hero (`#hero-carousel`):** 3 slides promocionais com botões de compra rápida, navegação por setas e indicadores, além de troca automática a cada `6500ms` com loop circular.
- **Vitrine de Destaques (`#home-featured-grid`):** exibe os pratos marcados como `featured: true` e atalho direto para o cardápio completo.

### 4. Cardápio Completo, Busca em Tempo Real e Abas
- **Busca instantânea (`#menu-search`):** filtra produtos por nome ou descrição em tempo real (`toLowerCase()`).
- **Filtros por categoria:** abas para *Todos (14)*, *Baldes & Frangos*, *Sanduíches & Burgers*, *Batatas & Acompanhamentos* e *Refris Típicos & Sobremesas*.
- **Cartões de produto (`createProductCardHTML`):** exibem imagem, etiqueta, título, descrição, preço formatado em `R$` (`formatBRL`) e botão `+ Adicionar`.

### 5. Nossa Receita & Cartões Explicativos
- Apresenta a história da marinada de 24 horas e **4 cartões explicativos** sobre temperos selecionados, fritura de precisão, entrega expressa e hospitalidade.

### 6. Carrinho de Compras (Drawer) e Pop-ups (Toasts)
- **Painel lateral (`#cart-drawer`):** permite adicionar itens, alterar quantidades (`+` / `-`), remover automaticamente ao chegar a zero, visualizar a taxa de entrega (`R$ 6,90`) e calcular o total.
- **Notificações toast (`showToast`):** exibem avisos temporários no canto inferior direito para ações como adicionar ao carrinho, login, cadastro, recuperação de senha, envio de contato e conclusão de pedido.

### 7. Modal de Conta (Login, Criar Conta e Esqueceu a Senha)
- **Janela modal (`#auth-modal`):** alterna entre os formulários de **Entrar**, **Criar Conta** e **Esqueceu a senha?**, atualizando o cabeçalho com o nome do usuário e permitindo sair da conta.

### 8. Contato e Rodapé
- **Seção Contato:** exibe endereços das unidades, telefone, horário de funcionamento e formulário com mensagem de confirmação na tela.
- **Rodapé (`<footer>`):** estruturado em 3 colunas com identidade da marca, atalhos para as seções e links de acessibilidade/informações institucionais.

---

## Estrutura de Arquivos

```text
├── index.html   # Estrutura semântica, barra de acessibilidade, seções, modais, carrinho e rodapé
├── style.css    # Variáveis CSS (:root), temas claro/escuro/alto contraste, layout Grid/Flex e responsividade
├── script.js    # Catálogo (14 itens), navegação, busca/filtros, carrinho, conta, carrossel e acessibilidade
└── README.md    # Documentação do projeto
```

---

## Como Executar Localmente

1. Faça o download ou clone o repositório contendo `index.html`, `style.css` e `script.js`.
2. Abra o `index.html` em qualquer navegador moderno (ou utilize o *Live Server* no VS Code).
3. Não é necessária instalação de pacotes, servidor ou configuração de banco de dados.