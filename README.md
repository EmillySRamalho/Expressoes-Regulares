# 📘 JavaScript – Estruturas de Repetição e Expressões Regulares

Este repositório contém exemplos práticos em **JavaScript** abordando diferentes tipos de **loops** e o uso básico de **Expressões Regulares (RegExp)**.
O objetivo é estudar e praticar conceitos fundamentais da linguagem.

---

## 🔁 Estruturas de Repetição

### 🔹 `for...of`

Usado para percorrer **valores** de arrays, strings ou outros iteráveis.

```javascript
const frutas = ['Banana', 'Morango', 'Uva'];

for (const fruta of frutas) {
  console.log(fruta);
}
```

Também pode ser usado para percorrer caracteres de uma string:

```javascript
const frase = 'eu amo frutas saudaveis';

for (const char of frase) {
  console.log(char);
}
```

---

### 🔹 `for...in`

Usado para percorrer **propriedades** de um objeto.

```javascript
const carro = {
  marca: 'Chevrolet',
  ano: 2018,
};

for (const propriedade in carro) {
  console.log(propriedade);
}
```

---

### 🔹 `for...in` com Arrays

Percorre os **índices** do array.

```javascript
const fruit = ['Banana', 'Morango', 'Uva'];

for (const index in fruit) {
  console.log(index);
}
```

Para acessar os valores:

```javascript
for (const index in fruit) {
  console.log(fruit[index]);
}
```

---

### 🔹 `do...while`

Executa o bloco **pelo menos uma vez**, mesmo que a condição seja falsa no início.

```javascript
let i = 0;

do {
  console.log(i++);
} while (i <= 25);
```

---

## 🔍 Expressões Regulares (RegExp)

### 🔹 Busca simples

Procura a primeira ocorrência da letra **"a"**.

```javascript
const padraoRegexp = /a/;
const texto = 'JavaScript';

const novoTexto = texto.replace(padraoRegexp, 'B');
console.log(novoTexto); // JBvaScript
```

---

### 🔹 Expressão literal

Procura a palavra **"Java"**.

```javascript
const regexp = /Java/;

console.log('JavaScript'.replace(regexp, 'Type'));
// TypeScript
```

---

### 🔹 Flag `g` (global)

Substitui **todas** as ocorrências encontradas.

```javascript
const regexp2 = /a/g;

console.log('JavaScript'.replace(regexp2, 'i'));
// JiviScript
```

---

## 🚀 Tecnologias Utilizadas

* JavaScript (ES6+)

---

## 📌 Objetivo

Praticar:

* Estruturas de repetição
* Diferença entre `for...of` e `for...in`
* Uso básico de Expressões Regulares
* Manipulação de strings
