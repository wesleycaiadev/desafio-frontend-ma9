# Gerenciador de Produtos MA9

Aplicação front-end desenvolvida como solução para o desafio técnico da MA9. Consiste em um painel administrativo voltado para o gerenciamento de um catálogo de produtos de um e-commerce, focado em performance, tipagem estática e usabilidade.

---

## Tecnologias Utilizadas

- **React + Vite**
- **TypeScript**
- **Zustand:** Gerenciamento de estado global.
- **GSAP:** Animações e transições de interface.
- **Sass (SCSS):** Estilização componentizada.
- **JSON-Server:** Mock de API RESTful para ambiente de desenvolvimento.

---

## Como executar o projeto localmente

**1. Clone o repositório e instale as dependências:**

```bash
git clone [https://github.com/wesleycaiadev/desafio-frontend-ma9.git](https://github.com/wesleycaiadev/desafio-frontend-ma9.git)
cd desafio-frontend-ma9
npm install
2. Inicie o Servidor da API (JSON-Server):
Em um terminal, rode o comando abaixo para iniciar o banco de dados simulado na porta 3001:

Bash
npm run server
(Nota: Certifique-se de que o script "server": "json-server --watch db.json --port 3001" esteja configurado no seu package.json. Caso contrário, utilize npx json-server --watch db.json --port 3001)

3. Inicie o Front-end:
Abra um novo terminal e inicie a aplicação:

Bash
npm run dev
Acesse a aplicação no navegador através do link gerado (geralmente http://localhost:5173).

Funcionalidades
CRUD Integrado: Criação, leitura, atualização e exclusão de produtos persistidos no JSON-Server.

Dual-View: Alternância instantânea entre visualização em Tabela (foco em dados) e Grid de Cards (foco visual).

Filtros Avançados: Busca textual, categoria e faixa de preço.

Indicadores Visuais: Barra de progresso de estoque e formatação monetária (BRL).

Validações: Tratamento de erros e validação de formulários (criação/edição).

Arquitetura e Decisões Técnicas
Para este desafio, optei por uma arquitetura focada na separação de responsabilidades (SoC) e otimização de renderização:

Separação de Camadas: A lógica de comunicação com a API foi abstraída em uma camada de serviço (services/api.ts). O Zustand foi adotado exclusivamente para o estado global da entidade Product, mantendo o fluxo limpo e sem o boilerplate do Redux. Estados efêmeros de interface (filtros, modais, alternância de views) foram isolados localmente com useState.

Performance: Operações de mapeamento de dados (como a extração dinâmica de categorias únicas e filtros em tempo real) foram envolvidas no hook useMemo, prevenindo recálculos desnecessários durante os ciclos de renderização do React.

Design e UI/UX: A interface foge do padrão genérico de dashboards, adotando um estilo clean focado em escaneabilidade. Foram aplicados "Ghost Buttons" e "Hover Reveals" na tabela para ocultar ações destrutivas até que o usuário foque na linha, reduzindo a carga cognitiva. O GSAP foi integrado para lidar com entradas fluídas e a Splash Screen inicial.
```
