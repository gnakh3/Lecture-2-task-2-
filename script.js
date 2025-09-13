let fruits = "Apple, Banana, Grape, Mango, Orange";
console.log(fruits);

let arrayedFruits = fruits.split(",").map(fruits => fruits.trim());
console.log(arrayedFruits);

console.log("Lenght:", fruits.length);
console.log("Uppercased:", fruits.toUpperCase());
console.log("Lowercased:", fruits.toLowerCase());

let renewedList = fruits.replace("Banana", "Strawberry"); 
console.log("Renewed list:",renewedList);

console.log(arrayedFruits[0] === "Apple");                
console.log(arrayedFruits[arrayedFruits.length - 1] === "Orange"); 

let joinedString = "";
for (let i = 0; i < arrayedFruits.length; i++) {
  joinedString += arrayedFruits[i];
  if (i < arrayedFruits.length - 1) {
    joinedString += " | ";
  }
}
console.log("Joined with | :", joinedString);

arrayedFruits.push("Pineapple")
console.log(arrayedFruits);

arrayedFruits.pop();
console.log(arrayedFruits);

arrayedFruits.unshift("Watermelon")
console.log(arrayedFruits);

arrayedFruits.shift();
console.log(arrayedFruits);

if (fruits.includes("Grape")) {
    console.log("Grape is available");
} else {
    console.log("Grape is not available");
}

let mangoIndex = arrayedFruits.indexOf("Mango")
console.log("Position of mango", mangoIndex);

console.log(arrayedFruits.length > 5 ? "The basket is full" : "The basket has space");

// morigi gamowvebebi

let basket = fruits.split(",").map(fruit => fruit.trim());

console.log("Fruits in basket", basket);

let userFruit = prompt("რა ხილი გნებავთ?")

if (basket.includes(userFruit)) {
    basket = basket.filter(fruit => fruit !== userFruit);
  console.log(`${userFruit} removed from the basket.`);
} else {
    basket.push(userFruit);
  console.log(`${userFruit} added to the basket.`);
}

console.log("განახლებული კალათა", basket);

let reversedBasket = [...basket].reverse();
console.log("Reversed basket", reversedBasket);

let repeatedBasket = "";
for (let i = 0; i < 2; i++) {
  repeatedBasket += basket.join(", ") + " ";
}
console.log("Basket repeated 2x:", repeatedBasket.trim());
