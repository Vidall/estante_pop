import { TITULO_MAX } from '../../shared/limites';
import { CampoInvalidoError } from '../errors/campo-invalido.error';

const CARACTERES_DE_CONTROLE = /[\u0000-\u001F\u007F]/;

/**
 * Título de um item do catálogo.
 *
 * Imutável e sempre válido: não existe um `Titulo` vazio, grande demais ou com
 * caracteres de controle. Use `Titulo.criar` para construir.
 */
export class Titulo {
  private constructor(readonly valor: string) {}

  static criar(entrada: unknown): Titulo {
    if (typeof entrada !== 'string') {
      throw new CampoInvalidoError('titulo', 'é obrigatório');
    }

    const valor = entrada.trim().replace(/\s+/g, ' ');

    if (valor.length === 0) {
      throw new CampoInvalidoError('titulo', 'é obrigatório');
    }
    if (valor.length > TITULO_MAX) {
      throw new CampoInvalidoError('titulo', `deve ter no máximo ${TITULO_MAX} caracteres`);
    }
    if (CARACTERES_DE_CONTROLE.test(valor)) {
      throw new CampoInvalidoError('titulo', 'contém caracteres inválidos');
    }

    return new Titulo(valor);
  }

  equals(outro: Titulo): boolean {
    return this.valor === outro.valor;
  }
}
