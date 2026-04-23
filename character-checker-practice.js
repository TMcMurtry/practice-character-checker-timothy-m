const readline = require('readline-sync');

let prompt1 = readline.question("Tell the computer something please.");
let prompt2 = readline.questionInt("Enter a number please.");

let chosenCharacter = prompt1[prompt2];

console.log(chosenCharacter);
