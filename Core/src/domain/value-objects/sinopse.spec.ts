import { describe, expect, it } from "vitest";
import { SINOPSE_MAX } from "../../shared/limites";
import { CampoInvalidoError } from "../errors/campo-invalido.error";
import { Sinopse } from "./Sinopse";

describe('Sinopse', () => {
    it('cria uma sinopse válida', () => {
        expect(Sinopse.criar('Um épico no deserto.')?.valor).toBe('Um épico no deserto.');
    });

    it('Remove espaços apenas nas pontas', () => {
        expect(Sinopse.criar(' Um épico')?.valor).toBe('Um épico');
    });

    it('Preserva quebra de linhas internas', () => {
        expect(
            Sinopse.criar('Paragrafo 1.\n \nParagrafo2.')?.valor
        ).toBe('Paragrafo 1.\n \nParagrafo2.');
    });

    it.each([
        ['nula', null],
        ['indefinida', undefined],
        ['vazia', ''],
        ['só espaços', ' ']
    ])('devolve null quando é %s (campo opcional)', (_descricao, entrada) => {
        expect(Sinopse.criar(entrada)).toBeNull();
    });

    it('aceita exatamente o tamanho máximo', () => {
        expect(()=> Sinopse.criar('a'.repeat(SINOPSE_MAX))).not.toBeNull();
    })

    it('rejeita acima do tamanho máximo', ()=> {
        expect(() => Sinopse.criar('a'.repeat(SINOPSE_MAX + 1))).toThrow(CampoInvalidoError);
    })

    it('rejeita valor que não é texto', ()=> {
        expect(() => Sinopse.criar(42)).toThrow(CampoInvalidoError)
    })

    it('rejeita caracteres de controle', ()=> {
        expect(() => Sinopse.criar('Du\u0000na')).toThrow(CampoInvalidoError)
    })

    it('não sinaliza HTML: guarda o texto cru', () => {
        expect(Sinopse.criar('<b>negrito</b>')?.valor).toBe('<b>negrito</b>');
    })

    it('identifica o campo no erro', ()=> {
        try{
            Sinopse.criar('a'.repeat(SINOPSE_MAX + 1));
            expect.unreachable('deveria ter lançado erro')
        }catch(erro) {
            expect((erro as CampoInvalidoError).campo).toBe('sinopse')
        }
    })

    it('compara dois valores pelo conteudo', ()=> {
        expect(Sinopse.criar('igual')?.equals(Sinopse.criar('igual')!)).toBe(true)
    })
});