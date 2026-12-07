import { ANO_LANCAMENTO_FUTURO_MAX, ANO_LANCAMENTO_MIN } from "../../shared/limites";
import { CampoInvalidoError } from "../errors/campo-invalido.error";

const SOMENTE_DIGITOS = /^\d+$/;

export class AnoLancamento {
    private constructor(readonly valor: number) {}

    static criar(entrada: unknown, anoAtual: number): AnoLancamento | null {
        if(entrada === null || entrada === undefined) {
            return null
        }

        let numero:number;

        if(typeof entrada === 'number') {
            numero = entrada
        } else if (typeof entrada === 'string') {
            const texto = entrada.trim();
            if(texto.length  === 0) return null
            if (!SOMENTE_DIGITOS.test(texto)) {
                throw new CampoInvalidoError('anoLancamento', 'deve ser um numero inteiro')
            }
            numero = Number(texto);
        } else {
            throw new CampoInvalidoError('anoLancamento', 'deve ser um numero inteiro')
        }

        if(!Number.isInteger(numero)) {
            throw new CampoInvalidoError('anoLancamento', 'deve ser um numero inteiro')
        }

        const maximo = anoAtual + ANO_LANCAMENTO_FUTURO_MAX;

        if(numero < ANO_LANCAMENTO_MIN || numero > maximo) {
            throw new CampoInvalidoError(
                'anoLancamento', 
                `deve estar entre ${ANO_LANCAMENTO_MIN} e ${maximo}`
            )
        };

        return new AnoLancamento(numero);
    }

    equals(outro: AnoLancamento): boolean {
        return this.valor === outro.valor
    }
}