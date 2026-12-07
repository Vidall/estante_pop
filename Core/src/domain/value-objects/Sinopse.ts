import { SINOPSE_MAX } from "../../shared/limites";
import { CampoInvalidoError } from "../errors/campo-invalido.error"

const CARACTERES_DE_CONTROLE = /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/;

export class Sinopse {
    private constructor(readonly valor: string) {}

    static criar(entrada: unknown): Sinopse | null {
        if(entrada === null || entrada === undefined) {
            return null
        }

        if (typeof entrada !== "string") {
            throw new CampoInvalidoError('sinopse', 'deve ser um texto')
        }

        const valor = entrada.trim();

        if(valor.length === 0) {
            return null
        }

        if(valor.length > SINOPSE_MAX) {
            throw new CampoInvalidoError('sinopse', `deve ter no máximo ${SINOPSE_MAX} caracteres.`)
        }

        if(CARACTERES_DE_CONTROLE.test(valor)) {
            throw new CampoInvalidoError('sinopse', 'Contém caracteres inválidos');
        }

        return new Sinopse(valor)
    }

    equals(outro: Sinopse): boolean {
        return this.valor === outro.valor
    }
}