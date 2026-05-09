/*const button = document.querySelector("button");
const body = document.querySelector('body');
const div = document.querySelector('div');

button.addEventListener('click', ()=>{
    body.classList.toggle("botao-dinamico");
    div.classList.toggle("ocultar-elemento");

    if (div.classList.contains('ocultar-elemento')){
        alert("Elemento Ocultado");
    }
});
const button = document.querySelector("button");
const modoclaro = document.querySelector('body');
const modoescuro = document.querySelector('body');

button.addEventListener('click', ()=>{
    modoclaro.classList.toggle("botao-escuro");
});*/

const elemento ={
    body:document.querySelector("body"),
    p:document.querySelector("p"),
    button:document.querySelector("button"),
};

elemento.button.addEventListener('click',()=>{
    elemento.body.classList.toggle("modo-escuro");

    if (elemento.body.classList.contains("modo-escuro")){
    elemento.p.innerText='Modo Escuro Ativado';
    elemento.button.innerText='Modo Claro';
    elemento.button.style.backgroundColor = "white";
    elemento.button.style.color = "black";
}else{
    elemento.body.classList.toggle("modo-claro");
    elemento.p.innerText='Modo Escuro Desativado';
    elemento.button.innerText='Modo Escuro';
    elemento.button.style.backgroundColor = "black";
    elemento.button.style.color = "white";
}}
);