import { MealBuilderProtocol } from "../interfaces/meal-builder-protocol";
import { CompositeMeal } from "./composite-meal";
import { Beans, Beverage, Dessert, Fish, Rice } from "./meals";

export class MainDishBuild implements MealBuilderProtocol {
    private _meal: CompositeMeal = new CompositeMeal()

    reset():this {
        this._meal = new CompositeMeal()
        return this
    }

    makeMeal(): this {
        const rice = new Rice('Arroz', 5)
        const fish = new Fish('Peixe', 10)
        const beans = new Beans('Feijão', 7)
        this._meal.add(rice)
        this._meal.add(fish)
        this._meal.add(beans)
        return this
    }

    makeBeverage(): this {
        const beverage = new Beverage("Bebida", 3)
        this._meal.add(beverage)
        return this
    }

    makeDessert(): this {
        const desset = new Dessert('Sobremesa', 8)
        this._meal.add(desset)
        return this
    }

    getMeal(): CompositeMeal {
        return this._meal
    }

    getPrice(): number {
        return this._meal.getPrice()
    }
     
}