# Guia de manutenção

Use Node.js 22.12 ou superior da linha 22 e `npm ci` para instalar as
dependências do lockfile. Após
atualizações de dependências, valide:

```bash
npm run lint
npm run build
npm audit
```

Os workflows de CI, auditoria e deploy usam Node.js 22. O workflow de segurança
executa também uma auditoria semanal aos domingos. Consulte os resultados na
aba Actions; as etapas de auditoria existentes não bloqueiam o workflow.

O React e seus tipos estão fixados na linha 19. Mantenha `react`,
`react-dom`, `@types/react` e `@types/react-dom` na mesma versão principal.
O lint usa Biome, o CSS usa Tailwind CSS 4 via `@tailwindcss/postcss` e o
servidor local usa a CLI atual do `json-server`.
