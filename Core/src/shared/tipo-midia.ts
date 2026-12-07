export const TIPOS_MIDIA = ['LIVRO', 'FILME', 'SERIE'] as const

export type TipoMidia = (typeof TIPOS_MIDIA)[number]

export const ROTULO_TIPO_MIDIA: Record<TipoMidia, string> = {
    LIVRO: 'Livro',
    FILME: 'Filme',
    SERIE: 'Série'
}

export function isTipoMidia(valor: unknown): valor is TipoMidia {
    return typeof valor === 'string' && (TIPOS_MIDIA as readonly string[]).includes(valor);
}