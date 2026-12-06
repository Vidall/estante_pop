import { describe, expect, it } from 'vitest';
import { CampoInvalidoError } from '../errors/campo-invalido.error';
import { TITULO_MAX } from '../../shared/limites';
import { Titulo } from './titulo';

describe('Titulo', () => {
  it('cria um título válido', () => {
    expect(Titulo.criar('Duna').valor).toBe('Duna');
  });

  it('remove espaços nas pontas e colapsa os espaços internos', () => {
    expect(Titulo.criar('  O   Senhor \t dos  Anéis ').valor).toBe('O Senhor dos Anéis');
  });

  it('aceita exatamente o tamanho máximo', () => {
    expect(Titulo.criar('a'.repeat(TITULO_MAX)).valor).toHaveLength(TITULO_MAX);
  });

  it.each([
    ['vazio', ''],
    ['só espaços', '   '],
    ['nulo', null],
    ['indefinido', undefined],
    ['número', 42],
  ])('rejeita título %s', (_descricao, entrada) => {
    expect(() => Titulo.criar(entrada)).toThrow(CampoInvalidoError);
  });

  it('rejeita título acima do tamanho máximo', () => {
    expect(() => Titulo.criar('a'.repeat(TITULO_MAX + 1))).toThrow(CampoInvalidoError);
  });

  it('rejeita caracteres de controle', () => {
    expect(() => Titulo.criar('Du\u0000na')).toThrow(CampoInvalidoError);
  });

  it('identifica o campo e o motivo no erro', () => {
    try {
      Titulo.criar('');
      expect.unreachable('deveria ter lançado erro');
    } catch (erro) {
      expect(erro).toBeInstanceOf(CampoInvalidoError);
      expect((erro as CampoInvalidoError).campo).toBe('titulo');
      expect((erro as CampoInvalidoError).code).toBe('CAMPO_INVALIDO');
    }
  });

  it('compara dois títulos pelo valor', () => {
    expect(Titulo.criar('Duna').equals(Titulo.criar(' Duna '))).toBe(true);
    expect(Titulo.criar('Duna').equals(Titulo.criar('Duna 2'))).toBe(false);
  });
});
