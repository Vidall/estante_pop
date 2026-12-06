# ADR-0001: Monorepo com pnpm workspaces e Core isolado

- **Status:** proposta
- **Data:** 2026-12-06

## Contexto

O Estante Pop tem três partes: regra de negócio (`Core`), API (`Api`) e
interface web (`Web`). As três compartilham o domínio e as regras de validação.
A entrega é acadêmica e individual, em um único repositório.

## Decisão

Usar um monorepo com **pnpm workspaces**, com os pacotes `Core`, `Api` e `Web`.

- O `Core` é compilado e consumido pela `Api` via `workspace:*`.
- O `Web` importa do `Core` apenas o subpath `shared` (enum de tipos e
  constantes de limite). Casos de uso o `Web` acessa pela API, via HTTP.
- Um só `pnpm test` roda os testes de todos os pacotes.

## Alternativas consideradas

- **Repositórios separados:** o versionamento do `Core` entre repositórios
  traria atrito sem benefício para um projeto individual.
- **npm workspaces:** permite usar uma dependência que o pacote não declarou,
  o que enfraquece o isolamento do `Core`.
- **Nx ou Turborepo:** excesso de ferramenta para apenas três pacotes.

## Consequências

- **Positivas:** o gerenciador garante que o `Core` não importe frameworks por
  engano; uma única instalação e um único conjunto de scripts.
- **Negativas:** o `Core` precisa ser compilado antes da `Api`, e o modo
  `watch` é necessário durante o desenvolvimento.
