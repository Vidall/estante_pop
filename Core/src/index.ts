// Ponto de entrada público do Core. Os exports entram aqui conforme o domínio cresce.
export { DomainError } from './domain/errors/domain-error';
export { CampoInvalidoError } from './domain/errors/campo-invalido.error';
export { Titulo } from './domain/value-objects/titulo';
export { AutorDiretor } from './domain/value-objects/autor-diretor';
export { TITULO_MAX, AUTOR_DIRETOR_MIN, AUTOR_DIRETOR_MAX } from './shared/limites';
