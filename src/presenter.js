import { setCantidad } from "./prioridades.js"; 

import { setPrecio } from "./prioridades.js"; 


/*
form.addEventListener("submit", (event) => {
  event.preventDefault();

  const firstNumber = Number.parseInt(first.value);
  const secondNumber = Number.parseInt(second.value);

  div.innerHTML = "<p>" + sumar(firstNumber, secondNumber) + "</p>";
});
*/
const first = document.querySelector("#primer-numero");
const div = document.querySelector("#resultado-div");
const form = document.querySelector("#totalizador-form");
const second = document.querySelector("#segundo-numero");

form.addEventListener("submit", (event) => {
  event.preventDefault();   
  const secondNumber = Number.parseInt(second.value);
  const firstNumber = Number.parseInt(first.value);
  div.innerHTML = "<p>" + setCantidad(firstNumber) + " " + setPrecio(secondNumber)+ "</p>";


  
  //div.innerHTML = "<p>" + setPrecio(secondNumber) + "</p>";
});
