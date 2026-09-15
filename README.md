# Gerenciador de Produtos MA9

Aplicação Front-end desenvolvida como solução para um desafio técnico de gerenciamento de catálogo de produtos.

## Destaques

- CRUD de produtos com persistência em uma API mock.
- Visualização em tabela e grid de cards.
- Busca, filtros por categoria e faixa de preço.
- Validação de formulários e formatação monetária em BRL.
- Estado global isolado por domínio com Zustand.
- Animações de interface com GSAP.
- Testes de componentes e comportamento.

## Stack

`React` `Vite` `TypeScript` `Zustand` `GSAP` `SCSS` `JSON Server` `Vitest`

## Arquitetura

A camada de serviço concentra a comunicação com a API. O estado persistente de produtos utiliza Zustand; filtros, modais e alternância de visualização ficam locais aos componentes que os controlam.

Essa separação mantém o fluxo previsível e evita colocar todo estado de interface em uma store global.

## Desenvolvimento local

`bash
git clone https://github.com/wesleycaiadev/desafio-frontend-ma9.git
cd desafio-frontend-ma9
npm install
npm run dev
`

O comando inicia o Vite e o JSON Server. A interface fica normalmente em `http://localhost:5173` e a API mock em `http://localhost:3001`.

## Comandos úteis

`bash
npm run build
npm run lint
npm run test
npm run preview
`
