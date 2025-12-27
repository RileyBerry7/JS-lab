"use strict";

console.log("Hello JavaScript!");
alert("Hi, I'm JavaScript!");

// Variables
let message;
message = ':3';
alert(message);

let x = 1, 
    y = 2, 
    z = 3;

// Button Interactivity
// 1. Get the button element
const button = document.getElementById('button');

// 2. Define the function to run on click
function doSomething() {
  alert('Hello from addEventListener!'); // Example action
  document.querySelector('h1').textContent = 'Button Clicked!'; // Change heading
}

// 3. Attach the function to the 'click' event
button.addEventListener('click', doSomething);

