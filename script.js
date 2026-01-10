// const numberQ1 = [1, 2, 3, 4, 5];
// const doubledNumbers = numberQ1.map(num => num * 2);

// document.getElementById("outputQ1").textContent = doubledNumbers.join(", ");

// =============================================================================

// const fruits = ["apple", "banana", "cherry"];

// const uppercasedFruits = fruits.map(fruits => fruits.toUpperCase());

// const list = document.getElementById("fruitList");

// uppercasedFruits.forEach(fruit => {
//     const li = document.createElement("li");
//     li.textContent = fruit;
//     list.appendChild(li);
// }); 
// ============================================================================

// const namesQ3 = [
//     {name: "Alice", age: 25},
//     {name: "Bob", age: 30},
//     {name: "Charlie", age: 35}
// ];

// const names = namesQ3.map(onlyName => onlyName.name);

// names.forEach(onlyName => {
//     const p = document.createElement("p");
//     p.textContent = onlyName;
//     document.body.appendChild(p);
// }
// )

// const names2 = namesQ3.map(person => {
//     // const p2 = document.createElement("p");
//     const p2 = document.getElementById("nameAge");
//     p2.textContent = `Name: ${person.name}, Age: ${person.age}`;
//     document.body.appendChild(p2);
// });
// =============================================================================


//Question 4

// const animals = ["dog", "elephant", "TigeR", "cat", "Giraffe"];

// const wordLengths = animals.map(word => `${word} = ${word.length}`);
// document.write(wordLengths);
// =============================================================================

//Question 5

const tasks = ["task01", "task02", "task03"];
const tasksDone = tasks.map(task => `$[task] - done`);
document.write(tasksDone);

