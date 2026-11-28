# Guia de manutenção

Use Node.js 22 e `npm ci` para instalar as dependências do lockfile. Após
atualizações de dependências, valide:

```bash
npm run lint
npm run build
npm audit
```

Os workflows de CI, auditoria e deploy usam Node.js 22. O workflow de segurança
executa também uma auditoria semanal aos domingos. Consulte os resultados na
aba Actions; as etapas de auditoria existentes não bloqueiam o workflow.

O React 18 ainda é aceito pelo Next.js 16, mas está obsoleto. Planeje sua
atualização para React 19 antes de migrar para Next.js 17.
