// Ponto de entrada público do Core. Os exports entram aqui conforme o domínio cresce.
export { CampoInvalidoError } from './domain/errors/campo-invalido.error';
export { AnoLancamento } from './domain/value-objects/ano-lancamento'
export { AutorDiretor } from './domain/value-objects/autor-diretor';
export { DomainError } from './domain/errors/domain-error';
export { Titulo } from './domain/value-objects/titulo';
export { Sinopse } from './domain/value-objects/sinopse'

export { TITULO_MAX, AUTOR_DIRETOR_MIN, AUTOR_DIRETOR_MAX, SINOPSE_MAX, ANO_LANCAMENTO_FUTURO_MAX, ANO_LANCAMENTO_MIN } from './shared/limites';
export { ROTULO_TIPO_MIDIA, TIPOS_MIDIA, isTipoMidia } from './shared/tipo-midia' 
export type { TipoMidia } from './shared/tipo-midia'
