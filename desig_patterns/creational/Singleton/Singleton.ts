// PONTOS POSITIVOS DO PADRÃO: 
//  > Acesso controldado a ìnstancia ùnica
//  > Permitir numero maior de instancias caso mude de  lazy instantiation, o singleton so é criado no momento do uso

// PONTOS NEGATIVOS:
// Erick Gramma diz que seria um ùnico padrão que ele removeria em caso de refatoração do livro
// É mas dificil de testar 
// Viola o principio da resposabilidade ùnica
// requer tratamento espeial em casos de concorrência
//

export class Singleton{
    private static _instance: Singleton | null = null;

    private constructor() {

    }

    get instance(): Singleton {
        if(Object.is(null, Singleton._instance)) {
            Singleton._instance = new Singleton()
        }
        return this.instance
    }
}