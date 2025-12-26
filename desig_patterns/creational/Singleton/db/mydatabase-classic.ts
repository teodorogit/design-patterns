import {User} from '../../interfaces/user'

export class MyDatabaseClassic {
    // private static ._instance: MyDatabaseClassic | null = null
    private static _instance?: MyDatabaseClassic
    private users: User[] = []

    private constructor() {}

    public static get instance() {
        if ( Object.is(null, MyDatabaseClassic._instance)) {
            MyDatabaseClassic._instance = new MyDatabaseClassic()
    }
    return MyDatabaseClassic._instance
}
    
    add (user:User):void {
        this.users.push(user)
    }

    remove(index: number): void {
        this.users.splice(index, 1)
    }

    show (): void {
        this.users.forEach((user) => console.log(user))
    }
}

// const db1 = MyDatabaseClassic.getInstance();
// const db2 = MyDatabaseClassic.getInstance();
// console.log(db1 === db2)

const myDBClassic = MyDatabaseClassic.instance
myDBClassic?.add({name: 'Mary', age: 22})
myDBClassic?.add({name: 'jhon', age: 42})
myDBClassic?.add({name: 'joseph', age: 32})