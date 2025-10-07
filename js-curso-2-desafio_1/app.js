let titulo = document.querySelector('h1');
titulo.innerHTML = "Hora do Desafio.";

function botaoConsole(){
    console.log("O botão foi clicado");
}

function botaoAlerta(){
    alert("Eu amo JS");
}

function botaoPrompt(){
    let cidade = prompt("Digite o nome de uma cidade do Brasil:");
    alert(`Estive em ${cidade} e lembrei de você.`);
}

function botaoSoma(){
    let numero1 = prompt("Digite o primeiro número:");

    let numero2 = prompt("Digite o segundo número:");

    let soma = Number(numero1) + Number(numero2);
    
    alert(`A soma dos números é: ${soma}`);
}

// Aula2
//Criar uma função que exibe "Olá, mundo!" no console.
function olaMundo(){
    console.log("Olá, mundo!");
}
olaMundo();
//Criar uma função que recebe um nome como parâmetro e exibe "Olá, [nome]!" no console.

function olaNome(nome){
    console.log(`Olá, ${nome}!`);
}
olaNome("Renan");
//Criar uma função que recebe um número como parâmetro e retorna o dobro desse número.
function dobroNumero(numero) {
    return numero * 2;
}
let numero = 5;
console.log(`O dobro de ${numero} é ${dobroNumero(numero)}`) 
//Criar uma função que recebe três números como parâmetros e retorna a média deles.
function mediaDeTresNumeros(num1, num2, num3){
    return (num1 + num2 + num3) / 3;
}

let n1 = 7;
let n2 = 8;
let n3 = 9;
console.log(`A média de ${n1}, ${n2} e ${n3} é ${mediaDeTresNumeros(n1, n2, n3)}`);
//Criar uma função que recebe dois números como parâmetros e retorna o maior deles.
function maiorNumero(num1, num2){
    return num1 > num2 ? num1 : num2;
}

let a = 10;
let b = 2;
console.log(`O maior número entre ${a} e ${b} é ${maiorNumero(a, b)}`);
//Criar uma função que recebe um número como parâmetro e retorna o resultado da multiplicação desse número por ele mesmo
function multiplicarPorEleMesmo(numero){
    return numero * numero;
}
let valor = 4;  
console.log(`O resultado de ${valor} multiplicado por ele mesmo é ${multiplicarPorEleMesmo(valor)}`);

//Aula 4 - Listas
// Crie uma lista vazia, com o nome listaGenerica.
let listaGenerica = [];
// Crie uma lista de frutas chamada listaDeFrutas com os seguintes elementos: 'banana', 'maçã' e 'laranja'.
let listaDeFrutas = ['banana', 'maçã', 'laranja'];
// Crie uma lista de linguagens de programação chamada linguagensDeProgramacao com os seguintes elementos: 'JavaScript','C','C++', 'Kotlin' e 'Python'.
let linguagensDeProgramacao = ['JavaScript','C','C++', 'Kotlin', 'Python'];
// Adicione à lista linguagensDeProgramacao os seguintes elementos: 'Java', 'Ruby' e 'GoLang'.
linguagensDeProgramacao.push('Java', 'Ruby', 'GoLang');
// Crie uma lista com 3 nomes e exiba no console apenas o primeiro elemento.
let listaDeNomes = ['Ana', 'Bruno', 'Carlos'];
// Crie uma lista com 3 nomes e exiba no console apenas o segundo elemento.
console.log(listaDeNomes[1]);
// Crie uma lista com 3 nomes e exiba no console apenas o último elemento.
