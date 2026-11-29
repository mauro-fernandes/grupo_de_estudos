# Tarefa: Migrar To-Do List de `json-server` para MSW + GitHub Pages (Static Export)

## 1. Contexto e Objetivo
O projeto atual já possui a interface e as chamadas CRUD funcionando localmente com `json-server`. 
**Objetivo:** Migrar a camada de dados para **MSW (Mock Service Worker) + `localStorage`** e configurar o Next.js para **Static Export (`output: 'export'`)**, permitindo que o app rode 100% no **GitHub Pages (em subcaminho)** e passe no build do **GitHub Actions (Node 24)** sem depender de backend ativo, mantendo as chamadas `fetch` reais no frontend.

---

## 2. Passos de Refatoração e Limpeza

### 2.1. Análise do Código Existente (Antes de alterar)
1. Inspecione o arquivo de dados do `json-server` (ex: `db.json`) para aproveitar os registros iniciais como estado padrão (*seed*) do `localStorage`.
2. Inspecione onde as chamadas `fetch` (ex: `http://localhost:3001/todos` ou similar) estão sendo feitas no projeto e mapeie o modelo de dados (`Todo`) e os verbos HTTP utilizados (`GET`, `POST`, `PATCH`/`PUT`, `DELETE`).

### 2.2. Dependências e `package.json`
1. Remova o `json-server` e scripts relacionados a ele (como `concurrently` ou scripts `server`/`dev:api`, se não forem mais necessários).
2. Instale o MSW:
   ```bash
   npm uninstall json-server
   npm install msw --save-dev
   npx msw init public/ --save
   
---

## 3. Configuração do Next.js para GitHub Pages (`next.config.mjs` ou `.ts`)
Configure o projeto para exportação estática e subcaminho do repositório (descubra o nome do repositório pelo `git remote` ou `package.json` e substitua `/nome-do-repo` abaixo):

```javascript
/** @type {import('next').NextConfig} */
const isProd = process.env.NODE_ENV === 'production';
const repoName = '/nome-do-repo'; // Ajustar para o nome real do repositório

const nextConfig = {
  output: 'export',
  basePath: isProd ? repoName : '',
  images: {
    unoptimized: true,
  },
  env: {
    NEXT_PUBLIC_BASE_PATH: isProd ? repoName : '',
  },
};

export default nextConfig;
```
*(Atenção: verifique se o projeto utiliza algum recurso incompatível com `output: 'export'`, como SSR dinâmico ou Route Handlers em `app/api`, e adapte para Client Components).*

---

## 4. Implementação do Mock REST (`src/mocks/`)

### 4.1. Handlers (`src/mocks/handlers.ts`)
- Crie os handlers interceptando o prefixo `${process.env.NEXT_PUBLIC_BASE_PATH || ''}/api/todos` (ou o endpoint correspondente ao seu `db.json`).
- **Persistência:** Leia e salve os dados no `localStorage`. Se o `localStorage` estiver vazio no primeiro acesso, inicialize-o com os dados extraídos do antigo `db.json`.
- **Operações:** Implemente `GET`, `POST`, `PATCH` (e/ou `PUT`, conforme usado no código atual) e `DELETE`, retornando os status HTTP adequados (`200`, `201`, `204`, `404`) e um `delay(150)` para preservar o comportamento assíncrono de rede.

### 4.2. Worker e Provider (`src/mocks/browser.ts` e `src/components/MockProvider.tsx`)
- Configure `setupWorker(...handlers)` em `src/mocks/browser.ts`.
- Crie o `MockProvider` (`'use client'`) que inicializa o worker tanto em `development` quanto em `production`, apontando explicitamente o caminho do Service Worker com `basePath`:
  ```typescript
  const basePath = process.env.NEXT_PUBLIC_BASE_PATH || '';
  await worker.start({
    onUnhandledRequest: 'bypass',
    serviceWorker: {
      url: `${basePath}/mockServiceWorker.js`,
    },
  });
  ```
- Garanta que a UI aguarde `worker.start()` concluir antes de disparar o `GET` inicial.
- Envolva a aplicação no `src/app/layout.tsx` com o `<MockProvider>`.

---

## 5. Atualização das Chamadas `fetch` no Frontend
- Substitua as URLs antigas do `json-server` (ex: `http://localhost:3001/...`) por caminhos relativos prefixados com o `basePath`:
  ```typescript
  const API_URL = `${process.env.NEXT_PUBLIC_BASE_PATH || ''}/api/todos`;
  ```
- Mantenha toda a UI, estilos e lógica de componentes existentes intactos, apenas conectando-os às novas URLs interceptadas pelo MSW.

    #### Nota sobre Deploy: O workflow do GitHub Actions já está configurado e operando normalmente. Só modifique arquivos em .github/workflows/ se necessário, mantendo o basePath / assetPrefix já existente no next.config (apenas exponha-o via NEXT_PUBLIC_BASE_PATH para o MSW localizar o mockServiceWorker.js). Só mude o que for realmente necessário para o deploy funcionar corretamente.

    #### Preservação do Código Existente: A aplicação já possui métodos REST implementados com fetch comunicando-se com o json-server. Aproveite e preserve, na medida do possível, os serviços/funções fetch existentes, os verbos HTTP utilizados (GET, POST, PUT/PATCH, DELETE), a estrutura dos payloads, as tipagens TypeScript e os componentes de UI. Altere apenas a URL base das requisições (substituindo http://localhost:... pelo caminho relativo ${process.env.NEXT_PUBLIC_BASE_PATH || ''}/api/...) e espelhe exatamente esses mesmos endpoints e formatos de resposta nos handlers do MSW.


---

## 6. Validação Final (Checklist)
- [ ] Arquivo `db.json` antigo removido após migrar os dados iniciais para o seed do MSW.
- [ ] `npm run build` conclui sem erros e gera a pasta estática `/out` contendo o `mockServiceWorker.js`.
- [ ] CRUD completo (criar, listar, editar, marcar como concluído e excluir) funciona no navegador e persiste após `F5` (reload).
- [ ] Nenhuma referência a `localhost:3001` ou `json-server` permanece no código-fonte.

