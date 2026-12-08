
const container = document.querySelector(".container")


let number = 0;
let operatorClicked = false;
let equalsClicked = false;
let decimalClicked = false;
const screen = document.querySelector(".screen")

screen.textContent = number;


const numOne = document.querySelector('#one')
numOne.addEventListener('click', () => {
    inputNumber("1");
    if (screen.textContent === "0"){
        return screen.textContent = "1";
    } else {
    return screen.textContent += "1";
    }

})
const numTwo = document.querySelector('#two')
numTwo.addEventListener('click', () => {
    inputNumber("2");
    if (screen.textContent === "0"){
        return screen.textContent = "2";
    } else {
    return screen.textContent += "2";
    }
})
const numThree = document.querySelector('#three')
numThree.addEventListener('click', () => {
    inputNumber("3");
    if (screen.textContent === "0"){
        return screen.textContent = "3";
    } else {
    return screen.textContent += "3";
    }
})
const numFour = document.querySelector('#four')
numFour.addEventListener('click', () => {
    inputNumber("4");
    if (screen.textContent === "0"){
        return screen.textContent = "4";
    } else {
    return screen.textContent += "4";
    }
})
const numFive = document.querySelector('#five')
numFive.addEventListener('click', () => {
    inputNumber("5");
    if (screen.textContent === "0"){
        return screen.textContent = "5";
    } else {
    return screen.textContent += "5";
    }
})
const numSix = document.querySelector('#six')
numSix.addEventListener('click', () => {
    inputNumber("6");
    if (screen.textContent === "0"){
        return screen.textContent = "6";
    } else {
    return screen.textContent += "6";
    }
})
const numSeven = document.querySelector('#seven')
numSeven.addEventListener('click', () => {
    inputNumber("7");
    if (screen.textContent === "0"){
        return screen.textContent = "7";
    } else {
    return screen.textContent += "7";
    }
})

const numEight = document.querySelector('#eight')
numEight.addEventListener('click', () => {
    inputNumber("8");
    if (screen.textContent === "0"){
        return screen.textContent = "8";
    } else {
    return screen.textContent += "8";
    }
})

const numNine = document.querySelector('#nine')
numNine.addEventListener('click', () => {
    inputNumber("9");
    if (screen.textContent === "0"){
        return screen.textContent = "9";
    } else {
    return screen.textContent += "9";
    }
})

const numZero = document.querySelector('#zero')
numZero.addEventListener('click', () => {
    inputNumber("0");
    if (screen.textContent === "0"){
        return screen.textContent = "0";
    } else {
    return screen.textContent += "0";
    }
})

const percent = document.querySelector('#percent')
percent.addEventListener('click', () => {
    if (screen.textContent.includes("%")){
        return
    }
    screen.textContent += "% ";
    return screen.textContent = operator.percentage(operandOne);
})

const decimal = document.querySelector('#decimal')
decimal.addEventListener('click', () => {

    if (operandOne.includes(".") === false){
        screen.textContent += ".";
        return operandOne += ".";
            
    } else if (operandTwo.includes(".") === false){
        screen.textContent += "."
        return operandTwo += "."
    }
})

const plus = document.querySelector('#plus')
plus.addEventListener('click', () => {
    
    /*if (currentOperator.includes("+")){
        return
    }*/

     if (operandOne !== "" && operatorClicked !== false && operandTwo !== ""){
        operandOne = calculate(currentOperator, operandOne, operandTwo);
        operandTwo = "";
        screen.textContent = operandOne;
    }
    currentOperator = "+"
    operatorClicked = true;
    return screen.textContent += " + ";
})
const minus = document.querySelector('#minus')
minus.addEventListener('click', () => {
    
    if (currentOperator.includes("-")){
        return
    }
    if (operandOne !== "" && operatorClicked !== false && operandTwo !== ""){
        operandOne = calculate(currentOperator, operandOne, operandTwo);
        operandTwo = "";
        screen.textContent = operandOne;
    }
    currentOperator = "-"
    operatorClicked = true;
    return screen.textContent += " - ";
})
const times = document.querySelector('#times')
times.addEventListener('click', () => {
    
    if (currentOperator.includes("*")){
        return
    }
    if (operandOne !== "" && operatorClicked !== false && operandTwo !== ""){
        operandOne = calculate(currentOperator, operandOne, operandTwo);
        operandTwo = "";
        screen.textContent = operandOne;
    }
    currentOperator = "*"
    operatorClicked = true;
    return screen.textContent += " x ";
})
const divide = document.querySelector('#divide')
divide.addEventListener('click', () => {
    
    if (currentOperator.includes("/")){
        return
    }
    if (operandOne !== "" && operatorClicked !== false && operandTwo !== ""){
        operandOne = calculate(currentOperator, operandOne, operandTwo);
        operandTwo = "";
        screen.textContent = operandOne;
    }
    currentOperator = "/"
    operatorClicked = true;
    return screen.textContent += " / ";
})

const paywall = document.getElementById("paywall")

const equals = document.querySelector('#equals')
equals.addEventListener('click', () => {
    paywall.showModal();
    if (operandOne === "" || operandTwo === "" || currentOperator === ""){
        return;
    } else {
        operandOne = Number(screen.textContent = calculate(currentOperator, operandOne, operandTwo)).toFixed(2);
        operatorClicked = false;
        equalsClicked = true;
        return operandTwo = "";
    } 
})

const inputNumber = (digit) =>{
    if (operatorClicked !== true){
        operandOne += digit;
    } else {
        operandTwo += digit;
    }

    console.log({
    operandOne,
    operandTwo,
    operatorClicked,
    currentOperator
});
}

const operator = {
    add: (x, y) => { return x + y },
    subtract: (x, y) => {return x - y},
    multiply: (x, y) => {return x * y},
    division: (x, y) => {return x / y},
    percentage: (x) => {return x / 100},
}
    let operandOne = "";
    let operandTwo = "";
    let currentOperator = "";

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
    operandOne = "";
    operandTwo = "";
    currentOperator = "";
    operatorClicked = false;
    equalsClicked = false;
    return screen.textContent = number;
});

const del = document.querySelector('#del')
del.addEventListener('click', () => {
    if (operandOne !== "" && operatorClicked === false&& operandTwo === ""){
        operandOne = operandOne.slice(0, -1);
        screen.textContent = screen.textContent.slice(0, -1);
    } else if (operandOne !== "" && operatorClicked === true && operandTwo === ""){
        operatorClicked = false;
        currentOperator = currentOperator.slice(0, -1);
        screen.textContent = screen.textContent.slice(0, -3);
    } else if (operandTwo !== ""){
        operandTwo = operandTwo.slice(0, -1);
        screen.textContent = screen.textContent.slice(0, -1);
    }
})

const openModal = document.getElementById("openModal")

const closeBtn = document.getElementById("closeBtn")
closeBtn.className = "closeBtn"

closeBtn.addEventListener('click', () => {
    paywall.close();
})

