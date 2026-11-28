# Atualização de dependências

O projeto usa Next.js 16, React 19 e Node.js 22 nos workflows do GitHub Actions.
As versões dos tipos do React também foram alinhadas com o React 19.

Instale as dependências registradas no lockfile com `npm ci` e execute:

```bash
npm run lint
npm run build
npm audit
```

O Next.js 16 não executa mais o ESLint durante o build: o lint é uma etapa
separada. Execute `npm audit` periodicamente, pois os avisos de segurança mudam
com o tempo.
