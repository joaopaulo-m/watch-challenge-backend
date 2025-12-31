# Backend – Desafio Watch Brasil

Este é o backend do desafio da Watch Brasil. Ele foi desenvolvido pensando em ser escalável, sustentável e organizado. Primeiro deixo aqui as instruções de instalação, e depois explico um pouco melhor sobre as decisões do projeto e arquitetura usada.

----------------------------------------------------
Como rodar o projeto

Tentei deixar essa parte o mais simples possível para rodar tudo sem dificuldades.

1) Instalar dependências

Use o package manager que preferir (npm, yarn, pnpm – o que usei no projeto).

Exemplo:
`pnpm install`

----------------------------------------------------
2) Dependências externas

A aplicação depende de:
- PostgreSQL (banco de dados)
- Redis (para rate limiter)

Você pode:
- usar os seus próprios serviços
- ou usar os que já deixei configurados no Docker Compose

Se for usar localmente, crie o arquivo .env na raiz e defina:

```
DATABASE_URL=postgresql://postgres:postgres@localhost:5432/challenge_watch
REDIS_HOST=
REDIS_PORT=
REDIS_PASSWORD=
```
----------------------------------------------------
3) Subindo serviços com Docker (opção mais fácil)

Já deixei um docker-compose.yml na raiz com:
- PostgreSQL
- Redis

Para subir:
`docker compose up -d`

Depois disso, configure no .env:

`DATABASE_URL=postgresql://postgres:postgres@localhost:5432/challenge_watch`

(O usuário e senha são os mesmos definidos no docker-compose.)

----------------------------------------------------
4) Rodar as migrações do Prisma

Após o banco estar ok, basta executar:

`pnpm prisma:migrate`

Isso aplica as migrações e deixa o banco pronto.

----------------------------------------------------
5) Rodar a aplicação

Para rodar o projeto em modo desenvolvimento:

`pnpm dev`

Depois disso a API já deve estar disponível localmente.

----------------------------------------------------
Sobre o projeto e arquitetura

O backend foi construído utilizando vários conceitos de:

- Domain-Driven Design (DDD)
- SOLID
- Clean Architecture

Todo o core da aplicação foi feito seguindo princípios de Test-Driven Development (TDD).

Existem testes unitários para:
- entidades de domínio
- casos de uso

Sendo bem sincero para o tamanho dessa aplicação, é claramente um caso de over-engineering, mas aqui a intenção é realmente demonstrar meu conhecimento técnico e experiência com esse tipo de arquitetura.

Abaixo deixo um diagrama bem simples apenas para facilitar o entendimento das entidades do sistema:

![Diagrama Simples](diagram.png)

----------------------------------------------------
Documentação da API

A API foi documentada utilizando:
- Swagger
- OpenAPI

Depois de seguir os passos de instalação, a documentação pode ser acessada em:

http://localhost:4000/api/v1/docs

----------------------------------------------------
Tecnologias utilizadas

Optei por uma abordagem simples nas ferramentas, focando mais nos conceitos e boas práticas.

Principais tecnologias:

- Node.js
- Express.js como framework HTTP
- Prisma ORM
- Vitest para testes
- Redis para rate limit
- PostgreSQL como banco
- Serverless + AWS Lambda para deploy

Sobre o Vitest:
Além de ser rápido, moderno e simples de configurar, ele é totalmente compatível com Jest, o que facilita bastante para quem já está acostumado com ele.

Testes podem ser executados com:
`pnpm test`

----------------------------------------------------
Segurança e boas práticas implementadas

- rate limiter nas rotas
- regras mais restritivas para login e cadastro
- autenticação com JWT simples
- separação clara de camadas e domínios

----------------------------------------------------
🙏 Agradecimento

Agradeço muito pela oportunidade.
Fico à disposição para conversar, responder dúvidas ou explicar melhor alguma decisão técnica.

Até mais! 👋
