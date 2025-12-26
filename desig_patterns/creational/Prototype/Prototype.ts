// Objetos estão diretamente ligados a outros objetos
// JS/TS são linguagens baseadas em protótios

//O Tipo do objeto a ser criado é determinado pelo objeto protótipo
// É tipicamente usado para evitar a recriacao de objetos "caros"
// Ajuda a evitar a explosao de subclasses
// Pode( ou não) manter um registro de objetos protótipos de um objeto separado
//  Geralmente é criado apenas com  um método "clone" dentro do objeto protótipo
// O metodo clone pode gerar uma 'shallow' ou 'deep' copy do objeto protótipo
// Evita que o cliente conheça as classes que criam os objetos


interface Prototype {
    clone(): Prototype
}

export class Person implements Prototype {
    constructor(public name: string, public age: number) {}

    clone():Person {
        // isso não é um clone!, estamos criando um novo objeto que tem este objeto como prototipo
        const newPerson = Object.create(this)
        return newPerson
    }
}