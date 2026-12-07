// Ponto de entrada público do Core. Os exports entram aqui conforme o domínio cresce.
export { CampoInvalidoError } from './domain/errors/campo-invalido.error';
export { AutorDiretor } from './domain/value-objects/autor-diretor';
export { DomainError } from './domain/errors/domain-error';
export { Titulo } from './domain/value-objects/titulo';
export { Sinopse } from './domain/value-objects/Sinopse'

export { TITULO_MAX, AUTOR_DIRETOR_MIN, AUTOR_DIRETOR_MAX, SINOPSE_MAX } from './shared/limites';
