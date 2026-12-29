# CINEMAGIC — base Next.js + TMDB

Esta é a primeira base técnica do CINEMAGIC: Next.js App Router, TypeScript e uma rota de servidor que consulta o TMDB sem expor o token no navegador.

## Requisitos
- Node.js 20.9 ou superior
- Uma conta no TMDB e um Read Access Token da API

## Rodar localmente
1. Extraia o projeto e abra a pasta no terminal.
2. Instale as dependências: `npm install`
3. Copie `.env.example` para `.env.local`.
4. Cole seu token em `TMDB_ACCESS_TOKEN=` dentro de `.env.local`.
5. Inicie: `npm run dev`
6. Abra `http://localhost:3000`.

## O que já funciona
- Página inicial responsiva com identidade CINEMAGIC.
- Carregamento de filmes em alta na semana.
- Busca de filmes por título em português.
- Pôsteres, ano e nota vindos do TMDB.
- Token mantido no servidor por meio das rotas `/api/movies/*`.

## Próximas etapas
1. Autenticação e perfis com Supabase.
2. Avaliações com nota de meia estrela e críticas.
3. Watchlist, histórico e listas persistentes no banco.
4. Gerador de artes para Instagram com pôster oficial.
5. Deploy na Vercel e configuração das variáveis de ambiente.

## Segurança
Não publique `.env.local`, não envie o token em mensagens e não use prefixo `NEXT_PUBLIC_` para a credencial do TMDB. O `.gitignore` já ignora arquivos `.env`.

O projeto usa dados e imagens do TMDB. Este produto utiliza a API do TMDB, mas não é endossado nem certificado pelo TMDB.


## Usar pelo Android (Termux)

O projeto pode ser executado em um Android recente com Termux, embora o desenvolvimento seja mais confortável em computador.

1. Instale o Termux pela página oficial do projeto (F-Droid ou GitHub; evite versões antigas da Play Store).
2. No Termux, execute: `pkg update && pkg upgrade -y`
3. Instale Node.js e ferramentas: `pkg install nodejs-lts git -y`
4. Copie a pasta `cinemagic-next-starter` para a pasta pessoal do Termux (`~/cinemagic-next-starter`).
5. Entre nela: `cd ~/cinemagic-next-starter`
6. Instale dependências: `npm install`
7. Crie/edite `.env.local` e configure `TMDB_ACCESS_TOKEN=SEU_TOKEN`
8. Inicie: `npm run dev -- --hostname 0.0.0.0`
9. No navegador do celular, abra `http://localhost:3000`.

Se o Android encerrar o Termux em segundo plano, reabra o Termux e execute novamente `cd ~/cinemagic-next-starter && npm run dev -- --hostname 0.0.0.0`.
