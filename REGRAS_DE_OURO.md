# Regras de Ouro — Portfólio Manuel André

> Obrigatórias para qualquer pessoa ou agente de IA que altere este projecto.

## 1. Git

### 1.1 Cada nova funcionalidade numa branch
- Nunca trabalhar directamente no `main`.
- Antes de começar, criar uma branch a partir do `main` actualizado:
  ```bash
  git checkout main && git pull
  git checkout -b <tipo>/<descricao-curta>
  ```
- Tipos: `feat/` (funcionalidade), `fix/` (correcção), `docs/` (documentação),
  `style/` (visual/CSS), `refactor/` (reorganização sem mudar comportamento).
  Exemplo: `feat/card-arrendaqui`, `fix/link-cv`.
- Uma branch = uma funcionalidade. Não misturar alterações não relacionadas.

### 1.2 Integração no `main`
- A branch entra no `main` por Pull Request no GitHub.
- Antes de abrir o PR: testar o site no browser (PT e EN, desktop e mobile)
  e confirmar que a consola não tem erros.
- Depois do merge, apagar a branch.

### 1.3 Commits
- Mensagens curtas e claras, a dizer o que muda (ex.: `Add arrendAqui project card`).
- Nunca fazer commit de segredos (`.env`, chaves, palavras-passe).

## 2. Conteúdo

### 2.1 Traduções
- Todo o texto visível tem `data-i18n` e entrada em PT **e** EN em `js/translations.js`.

### 2.2 Nome e ortografia
- O nome escreve-se sempre **Manuel André**.
- Usar uma só grafia em todo o site (ex.: "projecto").

## 3. Qualidade

- Todas as imagens têm `alt`; ícones-link têm `aria-label`.
- Links externos usam `target="_blank" rel="noopener"`.
- Cada página tem `<title>`, `meta description` e um único `<h1>`.
