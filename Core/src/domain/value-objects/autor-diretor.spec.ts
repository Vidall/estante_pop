import { describe, expect, it } from 'vitest';
import { AUTOR_DIRETOR_MAX, AUTOR_DIRETOR_MIN } from '../../shared/limites';
import { CampoInvalidoError } from '../errors/campo-invalido.error';
import { AutorDiretor } from './autor-diretor';

describe('AutorDiretor', () => {
  it('cria um autor ou diretor válido', () => {
    expect(AutorDiretor.criar('Frank Herbert')?.valor).toBe('Frank Herbert');
  });

  it('remove espaços nas pontas e colapsa os espaços internos', () => {
    expect(AutorDiretor.criar('  Frank   Herbert ')?.valor).toBe('Frank Herbert');
  });

  it.each([
    ['nulo', null],
    ['indefinido', undefined],
    ['vazio', ''],
    ['só espaços', '   '],
  ])('devolve null quando o valor é %s (campo opcional)', (_descricao, entrada) => {
    expect(AutorDiretor.criar(entrada)).toBeNull();
  });

  it('aceita os tamanhos limite', () => {
    expect(AutorDiretor.criar('a'.repeat(AUTOR_DIRETOR_MIN))).not.toBeNull();
    expect(AutorDiretor.criar('a'.repeat(AUTOR_DIRETOR_MAX))).not.toBeNull();
  });

  it('rejeita valor abaixo do tamanho mínimo', () => {
    expect(() => AutorDiretor.criar('a'.repeat(AUTOR_DIRETOR_MIN - 1))).toThrow(CampoInvalidoError);
  });

  it('rejeita valor acima do tamanho máximo', () => {
    expect(() => AutorDiretor.criar('a'.repeat(AUTOR_DIRETOR_MAX + 1))).toThrow(CampoInvalidoError);
  });

  it('rejeita valor que não é texto', () => {
    expect(() => AutorDiretor.criar(42)).toThrow(CampoInvalidoError);
  });

  it('rejeita caracteres de controle', () => {
    expect(() => AutorDiretor.criar('Fra\u0000nk')).toThrow(CampoInvalidoError);
  });

  it('identifica o campo no erro', () => {
    try {
      AutorDiretor.criar('a');
      expect.unreachable('deveria ter lançado erro');
    } catch (erro) {
      expect((erro as CampoInvalidoError).campo).toBe('autorDiretor');
      expect((erro as CampoInvalidoError).code).toBe('CAMPO_INVALIDO');
    }
  });

  it('compara dois valores pelo conteúdo', () => {
    const a = AutorDiretor.criar('Frank Herbert');
    const b = AutorDiretor.criar(' Frank Herbert ');
    expect(a?.equals(b!)).toBe(true);
  });
});
