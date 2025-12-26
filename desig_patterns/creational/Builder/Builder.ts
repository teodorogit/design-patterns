// O padrão sugere a separação do código que cria e o códugo que usa o objeto
// Trata da criação de objetos complexos (complexos mesmo)
// // Construtores muito complexos
// // Algoritmo de criação do objeto complexo
// Permite a criação de um objeto em etapas
// Permite method chaining
// O objeto final pode variar de acordo com a necessidade
// É um padrão complexo

import { CompositeMeal } from "./classes/composite-meal";
import { MainDishBuild } from "./classes/main-dish-builder";
import { Beans, Fish, Rice } from "./classes/meals";


// Pontos positivos
// Separa criação de utilização
// O cliente não precisa criar objetos diretamente
// O mesmo código pode construir objetos diferentes
// Ajuda na aplicação dos principios de SRP e OCP -> 

// Pontos negativos
// O código final pode se tornar muito complexo


const rice = new Rice('Arroz', 5);
const beans = new Beans('Feijão', 3);
const fish = new Fish('Peixe', 10);
const mealBOx = new CompositeMeal()
mealBOx.add(rice, beans, fish)

const mainMeal = new MainDishBuild()
mainMeal.getMeal()