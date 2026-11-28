# Atualização de dependências

O projeto usa Next.js 16 e Node.js 22 nos workflows do GitHub Actions.
O React 18 foi mantido para evitar uma migração adicional; seu suporte está
obsoleto no Next.js 16 e será removido no Next.js 17.

Instale as dependências registradas no lockfile com `npm ci` e execute:

```bash
npm run lint
npm run build
npm audit
```

O Next.js 16 não executa mais o ESLint durante o build: o lint é uma etapa
separada. Execute `npm audit` periodicamente, pois os avisos de segurança mudam
com o tempo.
