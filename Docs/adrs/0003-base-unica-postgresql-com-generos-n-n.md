# ADR-0003: Base única PostgreSQL com gêneros em relação N:N

- **Status:** proposta
- **Data:** 2026-12-06

## Contexto

O material da disciplina propõe uma tabela `item_midia` com a coluna `genero`
como texto. Queremos que muitos usuários possam cadastrar muitos livros, filmes
e séries, que um item possa ter mais de um gênero e que seja possível filtrar
por gênero.

## Decisão

Usar **uma única base PostgreSQL**, com três tabelas:

- `item_midia`: título, autor/diretor, ano, sinopse e tipo;
- `genero`: nome e `slug` único;
- `item_midia_genero`: associação N:N entre item e gênero.

O acesso é feito com Prisma. As restrições que o Prisma não expressa
(`CHECK`, extensões) entram no SQL da migração.

## Alternativas consideradas

- **Coluna de texto ou array de gêneros em `item_midia`:** sem integridade
  referencial e com filtro por gênero ineficiente.

## Consequências

- **Positivas:** integridade referencial; filtro por gênero com índice; busca
  global simples; um único banco para operar e fazer backup. A tabela
  `item_midia` continua cobrindo todos os atributos exigidos no material.
- **Negativas:** uma tabela a mais e um caso de uso a mais (cadastro de gêneros).
