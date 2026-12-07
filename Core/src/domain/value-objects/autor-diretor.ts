import { AUTOR_DIRETOR_MAX, AUTOR_DIRETOR_MIN } from '../../shared/limites';
import { CampoInvalidoError } from '../errors/campo-invalido.error';

const CARACTERES_DE_CONTROLE = /[\u0000-\u001F\u007F]/;

/**
 * Autor (livro) ou diretor (filme e série) de um item do catálogo.
 *
 * É um campo opcional: entrada ausente ou em branco resulta em `null`, não em erro.
 * Quando existe, é sempre válido. Use `AutorDiretor.criar` para construir.
 */
export class AutorDiretor {
  private constructor(readonly valor: string) {}

  static criar(entrada: unknown): AutorDiretor | null {
    if (entrada === null || entrada === undefined) {
      return null;
    }
    if (typeof entrada !== 'string') {
      throw new CampoInvalidoError('autorDiretor', 'deve ser um texto');
    }

    const valor = entrada.trim().replace(/\s+/g, ' ');

    if (valor.length === 0) {
      return null;
    }
    if (valor.length < AUTOR_DIRETOR_MIN || valor.length > AUTOR_DIRETOR_MAX) {
      throw new CampoInvalidoError(
        'autorDiretor',
        `deve ter entre ${AUTOR_DIRETOR_MIN} e ${AUTOR_DIRETOR_MAX} caracteres`,
      );
    }
    if (CARACTERES_DE_CONTROLE.test(valor)) {
      throw new CampoInvalidoError('autorDiretor', 'contém caracteres inválidos');
    }

    return new AutorDiretor(valor);
  }

  equals(outro: AutorDiretor): boolean {
    return this.valor === outro.valor;
  }
}
