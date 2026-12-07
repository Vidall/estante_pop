import { describe, expect, it } from "vitest"
import { CampoInvalidoError } from "../errors/campo-invalido.error"
import { ANO_LANCAMENTO_FUTURO_MAX, ANO_LANCAMENTO_MIN } from "../../shared/limites"
import { AnoLancamento } from "./ano-lancamento"

const ANO_ATUAL = 2026

describe('anoLancamento', () => {
    it('cria a partir de um numero', () => {
        expect(AnoLancamento.criar(1999, ANO_ATUAL)?.valor).toBe(1999)
    })

    it('cria a partir de um texto numero como vem de um formulário', () => {
        expect(AnoLancamento.criar('1999', ANO_ATUAL)?.valor).toBe(1999)
    })

    it.each([
        ['nulo', null],
        ['indefinido', undefined],
        ['vazio', ''],
        ['só espaços', ' ']
    ])(
        'devolve null quando é %s (campo opcional)',
        (_descricao, entrada) => {
            expect(AnoLancamento.criar(entrada, ANO_ATUAL)).toBeNull()
        }
    )

    it.each([
        ['texto com letras', 'abc'],
        ['numero com letra no fim', '2020a'],
        ['decimal no texto', '20.5'],
        ['negativo em texto', '-5'],
        ['decimal', 20.5],
        ['NaN', Number.NaN],
        ['infinito', Number.POSITIVE_INFINITY],
        ['booleano', true],
        ['objeto', {}]
    ])('rejeita %s', (_descricao, entrada) => {
        expect(() => AnoLancamento.criar(entrada, ANO_ATUAL)).toThrow(CampoInvalidoError)
    })

    it('aceita os anos limites', ()=> {
        expect(AnoLancamento.criar(ANO_LANCAMENTO_MIN, ANO_ATUAL)).not.toBeNull();
        expect(AnoLancamento.criar(ANO_ATUAL + ANO_LANCAMENTO_FUTURO_MAX, ANO_ATUAL)).not.toBeNull()
    })

    it('rejeita ano abaixo do minimo', ()=> {
        expect( () => AnoLancamento.criar(ANO_LANCAMENTO_MIN - 1, ANO_ATUAL)).toThrow(CampoInvalidoError);
    })

    it('rejeita ano acima do limite', ()=> {
        expect(() => AnoLancamento.criar(ANO_ATUAL + ANO_LANCAMENTO_FUTURO_MAX + 1, ANO_ATUAL)).toThrow(CampoInvalidoError);
    })

    it('o limite acompanha o ano atual informado', ()=> {
        expect(AnoLancamento.criar(2031, 2026)).not.toBeNull();
        expect(() => AnoLancamento.criar(2031, 2024)).toThrow(CampoInvalidoError);
    })

    it('identifica o campo no erro', ()=> {
        try{
            AnoLancamento.criar('abc', ANO_ATUAL);
            expect.unreachable('deveria ter lançado um erro')
        }catch(erro) {
            expect((erro as CampoInvalidoError).campo).toBe('anoLancamento')
        }
    })

    it('compara dois valores pelo conteudo', () => {
        expect(AnoLancamento.criar(1999, ANO_ATUAL)?.equals(AnoLancamento.criar(1999, ANO_ATUAL)!)).toBe(true)
    })
})