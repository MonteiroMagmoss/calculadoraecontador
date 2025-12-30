let userNum1 = document.getElementById("userNum1");
let userNum2 = document.getElementById("userNum2");
let operator = document.getElementById("operator");
let calculateButton = document.getElementById("calculate");
let resultDiv = document.getElementById("result");

calculateButton.addEventListener("click", function()
{
    let num1 = Number(userNum1.value);
    let num2 = Number(userNum2.value);
    let op = operator.value;
    let result;

    switch(op)
    {
        case "+":
            result = num1 + num2;
            break;
        case "-":
            result = num1 - num2;
            break;
        case "*":
            result = num1 * num2;
            break;
        case "/":
            result = num1 / num2;
            break;
        default:
            result = "Operador inválido";
            break;
    }
    resultDiv.textContent = "Resultado: " + result;
});

let startInput = document.getElementById("comeco");
let endInput = document.getElementById("fim");
let outputDiv = document.getElementById("output");
let outputDiv2 = document.getElementById("output2");

function gerarNumeros()
{
    let start = Number(startInput.value);
    let end = Number(endInput.value);

    let i = start;
    let x = start;
    let output = 0;
    let output2 = 0;

    while(i <= end)
    {
        if(i % 2 == 0)
        {
            output = output + i + " ";
            outputDiv.innerHTML = output;
        }
        i++;
    }
    do
    {
        if(x % 2 !== 0)
        {
            output2 = output2 + x + " ";
            outputDiv2.innerHTML = output2;
        } x++;
    }
    while(x <= end)
}