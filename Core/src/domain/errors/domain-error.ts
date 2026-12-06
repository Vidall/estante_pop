/**
 * Base de todos os erros de regra de negócio.
 *
 * Cada subclasse define um `code` estável. A camada de API usa esse código
 * para decidir o status HTTP, sem que o Core conheça HTTP.
 */
export abstract class DomainError extends Error {
  abstract readonly code: string;

  constructor(mensagem: string) {
    super(mensagem);
    this.name = new.target.name;
  }
}
