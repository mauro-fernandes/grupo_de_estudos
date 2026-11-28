# 🚀 Quick Start - Grupo de Estudos

## ⚡ Instalação Rápida

```bash
# 1. Use Node.js 22.12+ e instale as dependências
npm ci

# 2. Iniciar servidor de desenvolvimento
npm run dev

# 3. Abrir no navegador
# http://localhost:3000
```

## 📋 Comandos Disponíveis

```bash
# 🧪 Desenvolvimento
npm run dev          # Inicia dev server com hot reload

# 🏗️ Produção
npm run build        # Build otimizado para produção
npm run start        # Inicia servidor de produção

# 🔍 Qualidade de Código
npm run lint         # Verifica linting com Biome

# 🗄️ Backend Local
npm run server       # JSON Server na porta 3333
```

## 📁 Estrutura do Projeto

```
src/
├── app/              # Páginas e layout principal
├── components/       # Componentes React reutilizáveis
├── styles/           # Estilos globais
└── types/            # Tipos TypeScript

.github/workflows/   # GitHub Actions CI/CD
└── ci.yml           # Pipeline de build
└── security-audit.yml # Security checks

data/                # JSON Server database
├── db.json          # Dados locais
```

## 🔐 Segurança

Execute `npm audit` para verificar as vulnerabilidades conhecidas das versões
registradas no lockfile. O projeto utiliza React 19 com Next.js 16.

Para mais detalhes, veja [DEPENDENCY_UPDATES.md](./DEPENDENCY_UPDATES.md)

## 🐛 Troubleshooting

### Erro: `Cannot find module`
```bash
npm ci
```

### Porta 3000 ocupada
```bash
# Use outra porta
npm run dev -- -p 3001
```

### JSON Server não inicia
```bash
# Verifique se a porta 3333 está disponível
npm run server -- --port 3334
```

## 📚 Documentação

- **[DEPENDENCY_UPDATES.md](./DEPENDENCY_UPDATES.md)** - Detalhes de atualização
- **[MAINTENANCE.md](./MAINTENANCE.md)** - Guia de manutenção
- **[Next.js Docs](https://nextjs.org/docs)** - Documentação oficial

## 🤝 Contribuindo

1. Crie uma branch: `git checkout -b feature/sua-feature`
2. Commit suas mudanças: `git commit -m "feat: descrição"`
3. Push: `git push origin feature/sua-feature`
4. Abra um Pull Request

## ✅ Checklist Pré-Commit

- [ ] `npm run lint` passa
- [ ] `npm run build` passa
- [ ] Código segue padrões do projeto
- [ ] Commit message é descritiva

---

**Happy coding! 🎉**
