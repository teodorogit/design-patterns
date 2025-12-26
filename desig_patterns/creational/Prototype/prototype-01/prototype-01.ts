export interface Prototype {
    clone(): Prototype
}

export class Person implements Prototype {
    public addresses: Address[] = [];

    constructor(public name: string, public age: number) {
    }

    clone(): this {
        const newObj = Object.create(this)
        return newObj
    }

    addAddress(address: Address) {
        this.addresses.push(address)
    }

}

const person1 = new Person('luiz', 30)
const person2 = person1.clone()

console.log(person2.name)


export class Address implements Prototype{
    constructor(public street: string, public number: number) {

    }

    clone(): Address{
        return new Address(this.street, this.number)
    }
}

// const obj = _.cloneDeep(Object.prototype)  #usando bilbioteca para clonar deep