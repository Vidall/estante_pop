import { DomainError } from './domain-error';

/** Um campo recebeu um valor que viola suas regras (obrigatório, tamanho, formato). */
export class CampoInvalidoError extends DomainError {
  readonly code = 'CAMPO_INVALIDO';

  constructor(
    readonly campo: string,
    readonly motivo: string,
  ) {
    super(`Campo "${campo}" inválido: ${motivo}`);
  }
}
