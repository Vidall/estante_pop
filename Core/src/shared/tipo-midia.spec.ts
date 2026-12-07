import { describe, expect, it } from "vitest"
import { isTipoMidia, ROTULO_TIPO_MIDIA, TIPOS_MIDIA } from "./tipo-midia";

describe('TipoMidia', () => {
    it('lista os 3 tipos aceitos', ()=> {
        expect(TIPOS_MIDIA).toEqual(['LIVRO', 'FILME', 'SERIE']);
    })

    it.each([
        ['minúsculo', 'livro'],
        ['tipo inexistente', 'DOCUMENTARIO'],
        ['vazio', ""],
        ['nulo', null],
        ['indefinido', 'undefined'],
        ['número', 1]
    ])('rejeita %s', (_descricao, valor) => {
        expect(isTipoMidia(valor)).toBe(false)
    })

    it('tem um rotulo de exibição para cada tipo', ()=> {
        expect(ROTULO_TIPO_MIDIA).toEqual({
            LIVRO: 'Livro',
            FILME: 'Filme',
            SERIE: 'Série',
        })
    })
})