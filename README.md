# Estante Pop

Catálogo de livros, filmes e séries, desenvolvido no PIT (Projeto Integrador
Transdisciplinar) de Ciência da Computação.

Feito em **TypeScript**, com **DDD** e **Clean Architecture**.

## Estrutura

| Pasta  | Responsabilidade                                                    |
| ------ | ------------------------------------------------------------------- |
| `Docs` | Documentação: requisitos, specs, ADRs, modelagem, relatório         |
| `Core` | Regra de negócio: entidades, objetos de valor, casos de uso, portas |
| `Api`  | NestJS + Prisma + PostgreSQL (implementa as portas do Core)         |
| `Web`  | Next.js (interface web)                                             |

O `Core` não depende de framework nem de banco de dados.

## Requisitos

- Node.js 22 ou superior
- pnpm 11
- PostgreSQL 16
