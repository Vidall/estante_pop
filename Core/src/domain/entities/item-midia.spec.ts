import { describe, expect, it } from "vitest";
import { CampoInvalidoError } from "../errors/campo-invalido.error";
import { ItemMidia } from "./item-midia";

const AGORA = new Date('2026-12-07T10:00:00.000Z');
const DEPOIS = new Date();

const dadosValidos = {
    titulo: ' Duna',
    tipo: 'LIVRO',
    autorDiretor: 'Frank Herbert',
    anoLancamento: '1965',
    genero: 'Ficção científica',
    sinopse: ' Um épico no deserto.'
};

describe('ItemMidia', () => {
    it('criar item válido com os dados normalizados', () => {
        const item = ItemMidia.criar(dadosValidos, { id: 'abc', agora: AGORA });

        expect(item.toSnapshot()).toEqual({
            id: 'abc',
            titulo: 'Duna',
            tipo: 'LIVRO',
            autorDiretor: 'Frank Herbert',
            anoLancamento: 1965,
            genero: 'Ficção científica',
            sinopse: 'Um épico no deserto.',
            criadoEm: AGORA,
            atualizadoEm: AGORA
        });
    });

    it('aceita só titulo e tipo, deixando o resto como null', () => {
        const item = ItemMidia.criar(
            { titulo: 'Matrix', tipo: 'FILME' },
            { id: 'abc', agora: AGORA }
        );

        const dados = item.toSnapshot();

        expect(dados.autorDiretor).toBeNull();
        expect(dados.anoLancamento).toBeNull();
        expect(dados.genero).toBeNull();
        expect(dados.sinopse).toBeNull();
    });

    it('rejeita titulo vazio', () => {
        expect(() =>
            ItemMidia.criar(
                { ...dadosValidos, titulo: '' },
                { id: 'abc', agora: AGORA }
            )
        ).toThrow(CampoInvalidoError);
    });

    it('rejeita tipo invalido', () => {
        expect(() =>
            ItemMidia.criar(
                { ...dadosValidos, tipo: 'MUSICA' },
                { id: 'abc', agora: AGORA }
            )
        ).toThrow(CampoInvalidoError);
    });

    it('rejeita ano que não é número', () => {
        expect(() =>
            ItemMidia.criar(
                { ...dadosValidos, anoLancamento: 'abc' },
                { id: '1', agora: AGORA }
            )
        ).toThrow(CampoInvalidoError);
    });

    it('rejeita ano limite máximo da regra de negocio', () => {
        expect(() => 
            ItemMidia.criar(
                {...dadosValidos, anoLancamento: 2040 }, 
                {id: '1', agora: AGORA}
            )
        ).toThrow(CampoInvalidoError)
    })

    it('atualiza os dados e a data de atualização, preservando id e criação.', () => {
        const item = ItemMidia.criar(dadosValidos, {id: 'abc', agora: AGORA})
        item.atualizar({titulo: 'Duna: Parte 2', tipo: 'FILME'}, DEPOIS)
        const dados = item.toSnapshot();

        expect(dados.id).toBe('abc');
        expect(dados.titulo).toBe('Duna: Parte 2');
        expect(dados.tipo).toBe('FILME');
        expect(dados.autorDiretor).toBe('Frank Herbert');
        expect(dados.criadoEm).toEqual(AGORA);
        expect(dados.atualizadoEm).toEqual(DEPOIS);
    })

});