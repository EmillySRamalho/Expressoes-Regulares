//FOR OF

const frutas = ['Banana', 'Morango', 'Uva'];
const frase = 'eu amo frutas saudaveis';

for(const fruta of frutas) {
  console.log(fruta);
}

for(const char of frase) {
  console.log(char);
}

//For In

const carro = {
  marca: 'Chevrolet',
  ano: 2018,
}

for(const propriedade in carro) {
  console.log(propriedade);
}

//Arrays for in 

const fruit = ['Banana', 'Morango', 'Uva'];

for(const index in fruit) {
  console.log(index);
}

for(const index in fruit) {
  console.log(fruit[index]);
}

//DO/ WHILE

let i = 0;
do {
  console.log(i++)
} while (i <= 25);

//Regular Expressão 

// Procura: a
const padraoRegexp = /a/;

const texto = 'JavaScript';
const novoTexto = texto.replace(padraoRegexp, 'B');
// JBvaScript

console.log(novoTexto)

//Literal

// Procura: J seguido de a, v e a
const regexp = /Java/;

console.log('JavaScript'.replace(regexp, 'Type'));
// TypeScript

//Flag:G

// Procura: Todo a
const regexp2 = /a/g;

console.log('JavaScript'.replace(regexp2, 'i'));
// JiviScript

