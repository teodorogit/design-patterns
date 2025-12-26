 class Person  {
    static name: string 
    constructor() {}

    set name(name: string) {
        this.name = name
    }
}

export class PersonBuilder {
    private person = new Person();

    newPerson() {
        this.person = new Person()
    }

    setName(name:string): this {
        this.person.name = name;
        return this
    }
}