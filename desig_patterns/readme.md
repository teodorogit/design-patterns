## tentativa 01 de descrever os padroes estudados até o momento:

## Padroes Criacionais
### Singleton: Esse padrão é utilizado para impedir que uma classe seja instanciada mais de uma vez, criando uma variavel de acesso global á aplicação

class SingletonClass {
    private static _instance: SingletonClass | null = null
    private constructor() {}

    get instance():SingletonClass {
        if(Singleton._instance === null) {
            Singleton._instance = new SingletonClass()
        }
        return this._instance
    }
}
### BUILDER: O padrão build é utilizado quando trabalhamos com objetos complexos, ele possui 4 entidades principais sendo elas 
#### DIRECTOR: (opcional) que serve criar uma ordem no momento de instanciar os metódos do objeto criado apartir do build
#### BUILDER: (interface) que serve para definir quais métodos serão criados e delegar isso para os LEafs que implementarem a classe abstrata ou interface
#### ConcreteBuilder: a classe que de fato criará o objeto, sendo ela resposável por implementar a interface builder e retornar o objeto
#### PRODUCT: a classe  ( acho que abstrata) responsável por definir qual produto será criado, a fim de permitir dinamificar a criação de objetos apartir do mesmo builder

### Prototype
#### Esse padrão utiliza 

