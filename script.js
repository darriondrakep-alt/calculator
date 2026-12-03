
const container = document.querySelector(".container")


let number = 0;
const screen = document.querySelector(".screen")

screen.textContent = number;


const numOne = document.querySelector('#one')
numOne.addEventListener('click', () => {
    if (screen.textContent === "0"){
        operandOne = "1";
        return screen.textContent = "1";
    } else {
        operandTwo = '1';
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
    currentOperator = "+"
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
    return screen.textContent = calculate(currentOperator, operandOne, operandTwo);
})

const operator = {
    add: (x, y) => { return x + y },
    subtract: (x, y) => {return x - y},
    multiply: (x, y) => {return x * y},
    division: (x, y) => {return x / y},
}
    let operandOne;
    let operandTwo;
    let currentOperator;

const calculate = (operation, x, y) => {

    if (operation === "+"){
        return operator.add(Number(x), Number(y));
    } else if (operation === "-"){
        return operator.subtract(Number(x), Number(y));
    } else if (operation === "*"){
        return operator.multiply(Number(x), Number(y));
    } else if (operation === "/"){
        return operator.division(Number(x), Number(y));
    }
}

const clear = document.querySelector('#clear')
clear.addEventListener('click', () => {
    return screen.textContent = number;
});

const del = document.querySelector('#del')
del.addEventListener('click', () => {
    return screen.textContent = screen.textContent.slice(0, -1);
})