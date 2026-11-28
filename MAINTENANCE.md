# 🛠️ Guia de Manutenção e Segurança

## 📋 Overview

Este documento descreve como manter a aplicação segura, atualizada e compatível com GitHub Actions.

---

## 🔐 Segurança

### Verificar Vulnerabilidades

```bash
# Audit simples
npm audit

# Audit com détail JSON
npm audit --json

# Audit apenas crítico
npm audit --audit-level=critical
```

### Atualizar Vulnerabilidades Automaticamente

```bash
# Sem breaking changes
npm audit fix

# Com breaking changes (cuidado!)
npm audit fix --force
```

**⚠️ IMPORTANTE**: Use `--legacy-peer-deps` ao instalar:

```bash
npm install --legacy-peer-deps
npm audit fix --legacy-peer-deps
```

---

## 📦 Dependências

### Versão Pinned vs Range

A aplicação usa:
- **Versões pinned** (ex: `18.3.1`) para bibliotecas críticas
- **Ranges com caret** (ex: `^14.2.35`) para patch/minor updates

### Atualizar Dependências Manualmente

```bash
# Ver packages desatualizados
npm outdated

# Atualizar especificamente
npm update @mui/material

# Atualizar tudo
npm update
```

### Adicionar Nova Dependência

```bash
# Produção
npm install --legacy-peer-deps <package-name>

# Dev
npm install --save-dev --legacy-peer-deps <package-name>
```

---

## 🚀 GitHub Actions

### CI/CD Pipeline

Dois workflows estão configurados:

1. **`.github/workflows/ci.yml`** - Build e testes em 3 versões do Node.js
2. **`.github/workflows/security-audit.yml`** - Security checks semanais

### Como Usar

Os workflows executam automaticamente em:
- ✅ Cada push em `main` ou `develop`
- ✅ Cada pull request
- ⏰ Semanalmente (segunda-feira às 00:00 UTC)

Logs estão disponíveis em: **Actions** → **workflow name** → **run details**

---

## 🏗️ Build & Deploy

### Desenvolvimento

```bash
# Instalar dependências
npm install --legacy-peer-deps

# Dev server (hot reload)
npm run dev

# JSON Server (simulando backend)
npm run server
```

### Produção

```bash
# Build otimizado
npm run build

# Executar servidor
npm run start
```

### Type Checking

```bash
# Verificar tipos TypeScript
npx tsc --noEmit

# Com watch mode
npx tsc --noEmit --watch
```

---

## 🧹 Linting

```bash
# ESLint
npm run lint

# ESLint com fix automático
npx eslint . --fix
```

---

## 🔄 Próxima Atualização Major (Next 15)

Quando migrar para **Next.js 15**:

1. ✅ Requer React 19
2. ✅ Requer Node 18+
3. ✅ Resolve todas as vulnerabilidades conhecidas do 14.x
4. ✅ Performance melhorada

**Instruções:**

```bash
# Backup atual
git checkout -b upgrade/next-15

# Atualizar
npm update next@latest react@latest react-dom@latest

# Remove --legacy-peer-deps quando possível
npm install

# Test
npm run build
npm run lint
```

---

## 📊 Monitoramento

### Dependabot (Automatizado)

Habilite no GitHub:
1. **Settings** → **Code security and analysis**
2. Ativar **Dependabot alerts**
3. Ativar **Dependabot security updates**

Dependabot criará PRs automaticamente para atualizações de segurança.

### Verificação Manual

Execute regularmente:

```bash
# Semanal
npm audit

# Mensal
npm outdated
npm run build  # Verificar se compila com novas versões
```

---

## 🐛 Troubleshooting

### Erro: `ERESOLVE unable to resolve dependency tree`

**Solução**: Use `--legacy-peer-deps`

```bash
npm install --legacy-peer-deps
```

### Erro: `npm ERR! notarget No matching version found`

**Solução**: Verifique versão exata disponível

```bash
npm view <package-name> versions
```

### Build fails com `Type error`

**Solução**: Verifique TypeScript

```bash
npx tsc --noEmit
```

### ESLint errors em CI

**Solução**: Roda o fix antes de commitar

```bash
npx eslint . --fix
git add .
git commit -m "fix: linter errors"
```

---

## 📌 Checklist de Manutenção Mensal

- [ ] Executar `npm audit`
- [ ] Executar `npm outdated`
- [ ] Testar `npm run build`
- [ ] Testar `npm run lint`
- [ ] Revisar pull requests do Dependabot
- [ ] Verificar GitHub Actions logs
- [ ] Documentar mudanças em `CHANGELOG.md`

---

## 📚 Referências Úteis

- [npm docs](https://docs.npmjs.com/)
- [Next.js Documentation](https://nextjs.org/docs)
- [GitHub Actions Documentation](https://docs.github.com/en/actions)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [ESLint Rules](https://eslint.org/docs/latest/rules)
- [Material-UI Docs](https://mui.com)

---

**Última atualização**: 2026-11-28  
**Responsável**: Copilot
