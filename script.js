let number = 0;
const screen = document.querySelector(".screen")

screen.textContent = number;


const numOne = document.querySelector('#one')
numOne.addEventListener('click', () => {
    if (screen.textContent === "0"){
        return screen.textContent = "1";
    } else {
    return screen.textContent += "1";
    }
})

const numTwo = document.querySelector('#two')
numTwo.addEventListener('click', () => {
    if (screen.textContent === "0"){
        return screen.textContent = "2";
    } else {
    return screen.textContent += "2";
    }
})

const numThree = document.querySelector('#three')
numThree.addEventListener('click', () => {
    if (screen.textContent === "0"){
        return screen.textContent = "3";
    } else {
    return screen.textContent += "3";
    }
})

const numFour = document.querySelector('#four')
numFour.addEventListener('click', () => {
    if (screen.textContent === "0"){
        return screen.textContent = "4";
    } else {
    return screen.textContent += "4";
    }
})

const numFive = document.querySelector('#five')
numFive.addEventListener('click', () => {
    if (screen.textContent === "0"){
        return screen.textContent = "5";
    } else {
    return screen.textContent += "5";
    }
})

const numSix = document.querySelector('#six')
numSix.addEventListener('click', () => {
    if (screen.textContent === "0"){
        return screen.textContent = "6";
    } else {
    return screen.textContent += "6";
    }
})
const numSeven = document.querySelector('#seven')
numSeven.addEventListener('click', () => {
    if (screen.textContent === "0"){
        return screen.textContent = "7";
    } else {
    return screen.textContent += "7";
    }
})

const numEight = document.querySelector('#eight')
numEight.addEventListener('click', () => {
    if (screen.textContent === "0"){
        return screen.textContent = "8";
    } else {
    return screen.textContent += "8";
    }
})

const numNine = document.querySelector('#nine')
numNine.addEventListener('click', () => {
    if (screen.textContent === "0"){
        return screen.textContent = "9";
    } else {
    return screen.textContent += "9";
    }
})

const numZero = document.querySelector('#zero')
numZero.addEventListener('click', () => {
    if (screen.textContent === "0"){
        return screen.textContent = "0";
    } else {
    return screen.textContent += "0";
    }
})

const percent = document.querySelector('#percent')
percent.addEventListener('click', () => {
    return screen.textContent += "% ";
})

const decimal = document.querySelector('#decimal')
decimal.addEventListener('click', () => {
    return screen.textContent += ".";
})
const plus = document.querySelector('#plus')
plus.addEventListener('click', () => {
    return screen.textContent += " + ";
})
const minus = document.querySelector('#minus')
minus.addEventListener('click', () => {
    return screen.textContent += " - ";
})
const times = document.querySelector('#times')
times.addEventListener('click', () => {
    return screen.textContent += " x ";
})
const divide = document.querySelector('#divide')
divide.addEventListener('click', () => {
    return screen.textContent += " / ";
})
const equals = document.querySelector('#equals')
equals.addEventListener('click', () => {
    return calculate();
})
const clear = document.querySelector('#clear')
clear.addEventListener('click', () => {
    return screen.textContent = number;
});
const del = document.querySelector('#del')
del.addEventListener('click', () => {
    return screen.textContent = screen.textContent.slice(0, -1);
})




const add = function(a, b){
    return a + b;
}

const subtract = function(a, b){
    return a - b;
}

const multiply = function(a, b){
    return a * b;
}

const division = function(a, b){
    return a / b;
}

function calculate(operation, x, y){
    if (operation === "+" ){
        return add(x, y)
    } else if (operation === "-"){
        return subtract(x, y);
    } else if (operation === "*"){
        return multiply(x, y);
    } else if (operation === "/"){
        return divide(x, y);
    }
}