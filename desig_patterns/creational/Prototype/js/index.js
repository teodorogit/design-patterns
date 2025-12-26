const personPrototype = {
    name: 'luiz',
    lastName:'otavio',
    age: 23,

    fullName() {
    return `${this.name} ${this.lastName}`

}
}

const anotherPerson = Object.create(personPrototype);
console.log(anotherPerson)