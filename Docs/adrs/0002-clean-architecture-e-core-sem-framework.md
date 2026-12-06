# ADR-0002: Clean Architecture com Core sem framework

- **Status:** proposta
- **Data:** 2026-12-06

## Contexto

O material da disciplina descreve um sistema em camadas: Servlet (controlador),
Service (regra de negócio), DAO (acesso a dados) e JSP (visão). O objetivo é
manter essas responsabilidades separadas, para o código ser testável e fácil de
manter, sem acoplar a regra de negócio a framework ou banco.

## Decisão

Organizar o sistema em torno do `Core`, que contém:

- **domain:** entidades, objetos de valor e erros de domínio;
- **application:** casos de uso e portas (interfaces).

Equivalência com o material da disciplina:

| Material (Java)  | Estante Pop (TypeScript)                              |
| ---------------- | ----------------------------------------------------- |
| Classe de modelo | Entidade `ItemMidia` e objetos de valor               |
| DAO              | Porta `ItemMidiaRepository` (implementada com Prisma) |
| Service          | Casos de uso                                          |
| Servlet          | Controller NestJS (na `Api`)                          |
| JSP              | Páginas Next.js (no `Web`)                            |

O `Core` não importa NestJS, Prisma, Next nem React.

## Alternativas consideradas

- **NestJS puro (services chamando Prisma direto):** mais rápido de escrever,
  mas o domínio fica anêmico e os testes dependem do banco.
- **DDD completo com eventos de domínio:** complexidade desnecessária para o
  tamanho do projeto.

## Consequências

- **Positivas:** o `Core` é testado em milissegundos com repositórios em
  memória; a troca de banco ou framework não toca a regra de negócio; o mapeamento
  com o material da disciplina fica claro no relatório.
- **Negativas:** é preciso escrever mapeadores entre entidade e Prisma e
  duplicar alguns DTOs na borda.
