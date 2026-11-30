This is a [Next.js](https://nextjs.org/) project bootstrapped with [`create-next-app`](https://github.com/vercel/next.js/tree/canary/packages/create-next-app).

## Getting Started

Use Node.js 22 and install the locked dependencies:

```bash
npm ci
```

Then run the development server with `npm run dev`. There is no backend: the
`/api/todos` API is mocked in the browser by MSW and persisted in `localStorage`.

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/basic-features/font-optimization) to automatically optimize and load Inter, a custom Google Font.

## Servir na rede local (HTTPS)

O app é estático (`output: "export"`) e a API `/api/todos` é simulada pelo MSW
com persistência em `localStorage`. O MSW usa Service Worker, que o navegador só
registra em `localhost` ou em HTTPS com certificado **confiável**. Por isso, para
acessar por IP ou nome na LAN é preciso HTTPS.

Pré-requisito (uma vez): [`mkcert`](https://github.com/FiloSottile/mkcert#installation).

```bash
sudo apt install mkcert libnss3-tools
npm run preview:lan
```

O comando gera o certificado em `.certs/` (ignorado pelo git), faz o build na
raiz e serve `out/` em `https://<host>:8443`. Variáveis opcionais:

```bash
LAN_IP=192.168.15.5 LAN_HOST=meu-pc.local PORT=9443 npm run preview:lan
```

- `LAN_IP`: padrão é o primeiro IP de `hostname -I`.
- `LAN_HOST`: padrão é `$(hostname).local`.
- O certificado inclui IP, hostname, `localhost` e `127.0.0.1`, e é regenerado
  quando IP ou hostname mudam. Ele **não** detecta vencimento: ao vencer, rode
  `rm -rf .certs` e suba de novo.
- Reinicie o servidor sempre que o certificado for regenerado.
- Outros dispositivos precisam confiar na CA do `mkcert` (`mkcert -CAROOT` mostra
  onde está o `rootCA.pem`). Se o navegador roda no Windows (WSL), a CA também
  precisa estar instalada no Windows.
- O `localStorage` é por origem: cada dispositivo tem sua própria lista.
- Em Android, `.local` pode não resolver no Chrome; use o IP se o nome falhar.

## Prefixo de build (`PAGES_BASE_PATH`)

O `basePath` vem da variável `PAGES_BASE_PATH`. Sem ela, o build sai na raiz
(local e LAN). O workflow do GitHub Pages define `PAGES_BASE_PATH=/<repo>`.

```bash
npm run build                                  # raiz
PAGES_BASE_PATH=/grupo_de_estudos npm run build  # como no GitHub Pages
```

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js/) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/deployment) for more details.
