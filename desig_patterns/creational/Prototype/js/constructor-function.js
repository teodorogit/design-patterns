
function Person(firstName, lastName, age) {
    this.firstName = firstName
    this.lastName = lastName
    this.age = age
}


const personPrototype = {
    firstName: 'luiz',
    lastName:'otavio',
    age: 23,

    fullName() {
    return `${this.firstName} ${this.lastName}`

    }
}

Person.prototype = Object.create(personPrototype)
Person.prototype.constructor = Person


const anotherPerson = Object.create(personPrototype);


const p1 = new Person('luiz','miranda', 30)

function SubPerson(firstName, lastName, age) {
    Person.call(this, firstName, lastName, age);
    this.fromSubClass = 'Ola'
}

SubPerson.prototype = Object.create(Person.prototype)
SubPerson.prototype.constructor = SubPerson
console.log(SubPerson.hasOwnProperty('fromSubClass'))

const p2 = new SubPerson('maria', 'silva', 25)
